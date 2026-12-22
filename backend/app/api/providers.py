"""Opt-in sandbox. Browser endpoints require a session. Meta signs the raw body."""
import hashlib
import hmac
import json
import re
import time
from typing import Literal

from fastapi import HTTPException, Request
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel, Field, ValidationError, ConfigDict
from sqlalchemy import select, delete, update, insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from starlette.concurrency import run_in_threadpool

from app.adapters.config import IntegrationConfig
from app.adapters.gemini import GeminiAdapter
from app.adapters.whatsapp import WhatsAppAdapter, verify_signature
from app.db.models import provider_events, test_channels as channels, sessions
from app.domain.agent import reply
from app.domain.schemas import StrictModel, DemoMessage, Profile
from app.security.session import authenticate, opaque, digest
from app.services.quota import reserve

WEBHOOK = '/api/webhooks/whatsapp'
TOPICS = {'agua': 'hidratação', 'água': 'hidratação', 'rotina': 'organização'}


class Consent(StrictModel):
    consent: bool = Field(strict=True)


class LinkRequest(Consent):
    use_gemini: bool = Field(default=False, strict=True)


class Ask(Consent):
    topic: Literal['organização', 'hidratação']


class Incoming(BaseModel):
    model_config = ConfigDict(strict=True)
    sender: str = Field(alias='from', max_length=20)
    id: str = Field(min_length=1, max_length=512)
    timestamp: str = Field(pattern=r'^[0-9]{10}$')
    type: Literal['text']
    text: dict[str, str]


def incoming(payload, cfg):
    if not isinstance(payload, dict) or payload.get('object') != 'whatsapp_business_account':
        return
    def items(obj, key):
        values = obj.get(key) if isinstance(obj, dict) else None
        return (v for v in values if isinstance(v, dict)) if isinstance(values, list) else ()
    for entry in items(payload, 'entry'):
        for change in items(entry, 'changes'):
            value = change.get('value')
            if change.get('field') != 'messages' or not isinstance(value, dict):
                continue
            meta = value.get('metadata')
            if (not isinstance(meta, dict) or meta.get('phone_number_id') != cfg.whatsapp_phone_id
                    or value.get('messaging_product') != 'whatsapp'):
                continue
            for obj in items(value, 'messages'):
                try:
                    message = Incoming.model_validate(obj)
                except ValidationError:
                    continue
                if (message.sender == cfg.whatsapp_tester and
                        0 <= time.time() - int(message.timestamp) < 600):
                    yield message


def is_linked(c, uid):
    return bool(c.scalar(select(channels.c.sender_hash).where(
        channels.c.user_id == uid, channels.c.expires > time.time())))


def register(app, engine, snapshot, config=None, transport=None):
    cfg = config or IntegrationConfig.from_environment()
    gemini = GeminiAdapter(cfg, transport=transport)
    wa = WhatsAppAdapter(cfg, transport=transport)
    app.state.providers = cfg
    sender_hash = hmac.new(cfg.whatsapp_secret.encode(),
                           (cfg.whatsapp_phone_id + ':' + cfg.whatsapp_tester).encode(),
                           hashlib.sha256).hexdigest()

    def available():
        if not cfg.whatsapp_ready:
            raise HTTPException(503, 'Canal de teste desativado.')

    def answer(data, topic, allow_gemini=True):
        suggestion = None
        if allow_gemini and cfg.gemini_ready:
            suggestion = gemini.generate(
                profile=Profile.model_validate(data['profile']), message=DemoMessage(topic=topic),
                reserve=lambda: reserve(engine, 'gemini'))
        return {'reply': reply(data['agent'], topic, suggestion),
                'source': 'gemini' if suggestion else 'rules'}

    @app.get('/api/me/providers')
    def status(request: Request):
        with engine.connect() as c:
            session = authenticate(request, c)
            row = c.execute(select(channels).where(
                channels.c.session_hash == session['token_hash'],
                channels.c.expires > time.time())).mappings().first()
            enabled = snapshot(c, session['user_id'])['profile'].get('text_version') == '2026-12-v2'
            return {'gemini': enabled and cfg.gemini_ready, 'whatsapp': enabled and cfg.whatsapp_ready,
                    'linked': bool(row and row['sender_hash'] == sender_hash)}

    def approved(request, c, body):
        session = authenticate(request, c, write=True)
        data = snapshot(c, session['user_id'])
        if not body.consent or data['profile'].get('text_version') != '2026-12-v2':
            raise HTTPException(403, 'Confirme os avisos e o teste externo.')
        return session, data

    @app.post('/api/me/gemini')
    def ask(body: Ask, request: Request):
        if not cfg.gemini_ready:
            raise HTTPException(503, 'Gemini desativado.')
        with engine.connect() as c:
            _, data = approved(request, c, body)
        return answer(data, body.topic)

    @app.post('/api/me/whatsapp')
    def issue(body: LinkRequest, request: Request):
        available()
        with engine.begin() as c:
            session, _ = approved(request, c, body)
            now = time.time()
            c.execute(delete(channels).where(channels.c.expires <= now))
            if c.scalar(select(channels.c.user_id).where(channels.c.sender_hash.is_not(None))):
                raise HTTPException(409, 'O número de teste já está vinculado.')
            c.execute(delete(channels).where(channels.c.user_id == session['user_id']))
            code = opaque()
            c.execute(insert(channels).values(user_id=session['user_id'],
                      session_hash=session['token_hash'], code_hash=digest(code),
                      use_gemini=int(body.use_gemini and cfg.gemini_ready),
                      expires=min(now + 600, session['expires_at'])))
        return {'url': f'https://wa.me/{cfg.whatsapp_business_number}?text=NUVVI%20{code}'}

    @app.delete('/api/me/whatsapp', status_code=204)
    def unlink(request: Request):
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            c.execute(delete(channels).where(channels.c.user_id == uid))

    @app.get(WEBHOOK, response_class=PlainTextResponse)
    def challenge(request: Request):
        available()
        q = request.query_params
        token = q.get('hub.verify_token', '')
        value = q.get('hub.challenge', '')
        if (q.get('hub.mode') != 'subscribe' or not re.fullmatch('[0-9]{1,64}', value)
                or not hmac.compare_digest(token.encode(), cfg.whatsapp_verify_token.encode())):
            raise HTTPException(403, 'Verificação recusada.')
        return value

    def process(message):
        now = time.time()
        text = message.text.get('body', '').strip()
        code = re.fullmatch(r'NUVVI ([A-Za-z0-9_-]{43})', text)
        topic = TOPICS.get(text.casefold())
        with engine.begin() as c:
            c.execute(delete(provider_events).where(provider_events.c.expires <= now))
            claim = sqlite_insert(provider_events).values(
                message_hash=digest(message.id), expires=now + 1200).on_conflict_do_nothing()
            if not c.execute(claim).rowcount:
                return
            c.execute(delete(channels).where(channels.c.expires <= now))
            if code:
                current = c.execute(select(channels.c.user_id, sessions.c.expires_at)
                    .join(sessions, channels.c.session_hash == sessions.c.token_hash)
                    .where(channels.c.code_hash == digest(code[1]), sessions.c.expires_at > now)).first()
                if not current or c.scalar(select(channels.c.user_id).where(channels.c.sender_hash.is_not(None))):
                    return
                c.execute(update(channels).where(channels.c.user_id == current.user_id)
                    .values(code_hash=None, sender_hash=sender_hash, expires=current.expires_at))
                result = 'Nuvvi de teste conectada. Envie água ou rotina. Para desconectar, envie sair.'
            else:
                uid = c.scalar(select(channels.c.user_id).where(channels.c.sender_hash == sender_hash))
                if not uid:
                    return
                if text.casefold() == 'sair':
                    c.execute(delete(channels).where(channels.c.user_id == uid))
                    return
                if not topic:
                    return
                data = snapshot(c, uid)
                use_gemini = c.scalar(select(channels.c.use_gemini).where(channels.c.user_id == uid))
        if topic:
            response = answer(data, topic, use_gemini)
            label = 'Seleção Gemini' if response['source'] == 'gemini' else 'Regras locais'
            result = f'Nuvvi de teste · {label} — ' + response['reply']
            with engine.connect() as c:
                if not c.scalar(select(channels.c.user_id).where(
                        channels.c.user_id == uid, channels.c.sender_hash == sender_hash,
                        channels.c.expires > time.time())):
                    return
        wa.send(sender=message.sender, timestamp=int(message.timestamp), text=result,
                reserve=lambda: reserve(engine, 'whatsapp'))

    @app.post(WEBHOOK)
    async def receive(request: Request):
        available()
        raw = await request.body()
        if not verify_signature(raw, request.headers.get('x-hub-signature-256', ''), cfg.whatsapp_secret):
            raise HTTPException(403, 'Assinatura inválida.')
        try:
            payload = json.loads(raw)
        except (ValueError, RecursionError):
            raise HTTPException(400, 'Evento inválido.')
        for message in incoming(payload, cfg):
            await run_in_threadpool(process, message)
        return {'received': True}
