import os
import time
import json
import uuid
import secrets
from collections import defaultdict, deque
from fastapi import FastAPI, Request, Response, HTTPException
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy import select, insert, update, delete
from sqlalchemy.exc import IntegrityError
from app.api import journal, transfer, providers
from app.adapters.preview import gemini_context, whatsapp_preview
from app.db.connection import make_engine
from app.db.models import users, profiles, agents, sessions, consents, tokens, links, events
from app.domain.schemas import Profile, DemoMessage, Activation
from app.domain.agent import configuration, reply
from app.security.session import authenticate, digest, opaque

def create_app(database_url=None, *, provider_config=None, transport=None):
    app = FastAPI(title='Nuvvi API', docs_url=None, redoc_url=None)
    engine = make_engine(database_url or os.getenv('DATABASE_URL', 'sqlite:///./nuvvi.db'))
    app.state.engine = engine
    origin = os.getenv('APP_ORIGIN', 'http://127.0.0.1:5173')
    limits = defaultdict(deque)

    @app.middleware('http')
    async def guard(request: Request, call_next):
        if request.method in ('POST', 'PATCH', 'DELETE'):
            signed_route = request.method == 'POST' and request.url.path == providers.WEBHOOK
            if not signed_route and request.headers.get('origin') != origin:
                return JSONResponse({'detail': 'Origem não autorizada.'}, status_code=403)
            bucket = limits[request.client.host if request.client else 'local']
            now = time.monotonic()
            while bucket and bucket[0] < now - 60:
                bucket.popleft()
            if len(bucket) >= 90:
                return JSONResponse({'detail': 'Muitas tentativas. Aguarde um minuto.'}, status_code=429, headers={'Retry-After': '60'})
            bucket.append(now)
            body = bytearray()
            async for chunk in request.stream():
                body.extend(chunk)
                if len(body) > 32768:
                    return JSONResponse({'detail': 'Solicitação muito grande.'}, status_code=413)
            request._body = bytes(body)
        try:
            response = await call_next(request)
        except Exception:
            response = JSONResponse({'detail': 'Não foi possível concluir. Tente novamente.'}, status_code=500)
        response.headers.update({'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'"})
        return response

    @app.exception_handler(RequestValidationError)
    async def validation_error(_, exc):
        return JSONResponse({'detail': 'Revise os campos informados.', 'fields': ['.'.join(map(str, e['loc'][1:])) for e in exc.errors()]}, status_code=422)

    @app.get('/api/health')
    def health():
        with engine.connect() as c:
            c.execute(select(sessions.c.token_hash).limit(1))
        return {'status': 'ok', 'mode': 'demo', 'external_integrations': app.state.providers.gemini_ready or app.state.providers.whatsapp_ready}

    @app.get('/api/session')
    def session(request: Request, response: Response):
        csrf = opaque()
        with engine.begin() as c:
            c.execute(delete(sessions).where(sessions.c.expires_at < time.time()))
            try:
                current = authenticate(request, c, require_user=False)
                c.execute(update(sessions).where(sessions.c.token_hash == current['token_hash']).values(csrf_hash=digest(csrf)))
            except HTTPException:
                token = opaque()
                c.execute(insert(sessions).values(token_hash=digest(token), csrf_hash=digest(csrf), expires_at=time.time() + 86400))
                response.set_cookie('nuvvi_session', token, httponly=True, samesite='strict', secure=os.getenv('COOKIE_SECURE') == 'true', max_age=86400, path='/api')
        return {'csrf': csrf, 'mode': 'demo'}

    def snapshot(c, uid):
        p = c.execute(select(profiles).where(profiles.c.user_id == uid)).mappings().one()
        a = c.execute(select(agents.c.configuration).where(agents.c.user_id == uid)).scalar_one()
        if 'plan' not in a:
            a = configuration(Profile.model_validate(p['answers']), p['version'])
        return {'profile': p['answers'], 'version': p['version'], 'agent': a}

    journal.register(app, engine, snapshot)
    transfer.register(app, engine)

    def record_consents(c, uid, profile):
        for purpose, granted in [('demo_profile', True), ('reminders', profile.reminder_consent)]:
            c.execute(insert(consents).values(id=str(uuid.uuid4()), user_id=uid, purpose=purpose, text_version=profile.text_version, granted=granted, recorded_at=time.time()))

    @app.post('/api/onboarding', status_code=201)
    def onboarding(profile: Profile, request: Request):
        key = request.headers.get('idempotency-key', '')
        if not 16 <= len(key) <= 80:
            raise HTTPException(400, 'Chave de tentativa inválida.')
        payload_hash = digest(json.dumps(profile.model_dump(), sort_keys=True))
        try:
            with engine.begin() as c:
                s = authenticate(request, c, require_user=False, write=True)
                old = c.execute(select(events).where(events.c.session_hash == s['token_hash'], events.c.key == key)).mappings().first()
                if old:
                    if old['payload_hash'] != payload_hash:
                        raise HTTPException(409, 'Tentativa já utilizada para outros dados.')
                    return snapshot(c, old['user_id'])
                if s['user_id']:
                    raise HTTPException(409, 'Já existe um perfil nesta sessão. Use editar ou excluir.')
                uid = str(uuid.uuid4())
                c.execute(insert(users).values(id=uid, display_name=profile.display_name, timezone=profile.timezone, created_at=time.time()))
                changed = c.execute(update(sessions).where(sessions.c.token_hash == s['token_hash'], sessions.c.user_id.is_(None)).values(user_id=uid))
                if changed.rowcount != 1:
                    raise HTTPException(409, 'Cadastro em andamento. Tente novamente.')
                c.execute(insert(profiles).values(user_id=uid, version=1, answers=profile.model_dump(), updated_at=time.time()))
                c.execute(insert(agents).values(user_id=uid, configuration=configuration(profile, 1)))
                record_consents(c, uid, profile)
                c.execute(insert(events).values(id=str(uuid.uuid4()), user_id=uid, session_hash=s['token_hash'], key=key, payload_hash=payload_hash))
                return snapshot(c, uid)
        except IntegrityError:
            raise HTTPException(409, 'Cadastro em andamento. Tente novamente.')

    @app.get('/api/me/profile')
    def me(request: Request):
        with engine.connect() as c:
            return snapshot(c, authenticate(request, c)['user_id'])

    @app.patch('/api/me/profile')
    def edit(profile: Profile, request: Request):
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            expected = request.headers.get('if-match', '')
            current = snapshot(c, uid)
            if expected != str(current['version']):
                raise HTTPException(409, 'O perfil mudou. Recarregue antes de editar.')
            version = current['version'] + 1
            result = c.execute(update(profiles).where(profiles.c.user_id == uid, profiles.c.version == current['version']).values(answers=profile.model_dump(), version=version, updated_at=time.time()))
            if result.rowcount != 1:
                raise HTTPException(409, 'O perfil mudou. Recarregue antes de editar.')
            c.execute(update(users).where(users.c.id == uid).values(display_name=profile.display_name, timezone=profile.timezone))
            c.execute(update(agents).where(agents.c.user_id == uid).values(configuration=configuration(profile, version)))
            record_consents(c, uid, profile)
            return snapshot(c, uid)

    @app.get('/api/me/data')
    def export(request: Request):
        with engine.connect() as c:
            uid = authenticate(request, c)['user_id']
            data = snapshot(c, uid)
            data['consents'] = [dict(r) for r in c.execute(select(consents.c.purpose, consents.c.text_version, consents.c.granted, consents.c.recorded_at).where(consents.c.user_id == uid)).mappings()]
            data['journal'] = journal.entries(c, uid)
            data['channel'] = link_status(request)
            data['whatsapp_test_linked'] = providers.is_linked(c, uid)
            return JSONResponse(data, headers={'Content-Disposition': 'attachment; filename="nuvvi-demo.json"'})

    @app.delete('/api/me/data', status_code=204)
    def erase(request: Request, response: Response):
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            c.execute(delete(users).where(users.c.id == uid))
        response.delete_cookie('nuvvi_session', path='/api')

    @app.post('/api/me/activation-token')
    def activation_token(request: Request):
        token = opaque()
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            if c.execute(select(links).where(links.c.user_id == uid)).first():
                raise HTTPException(409, 'Demonstração já vinculada.')
            c.execute(update(tokens).where(tokens.c.user_id == uid).values(revoked=True))
            c.execute(insert(tokens).values(user_id=uid, token_hash=digest(token), expires_at=time.time()+600, revoked=False))
        return {'token': token, 'expires_in': 600, 'mode': 'demo', 'status': 'pending'}

    @app.get('/api/me/link-status')
    def link_status(request: Request):
        with engine.connect() as c:
            uid = authenticate(request, c)['user_id']
            if c.execute(select(links).where(links.c.user_id == uid)).first():
                return {'status': 'linked', 'mode': 'demo'}
            token = c.execute(select(tokens).where(tokens.c.user_id == uid, tokens.c.revoked == False).order_by(tokens.c.expires_at.desc())).mappings().first()
            return {'status': ('pending' if token['expires_at'] > time.time() else 'expired') if token else 'not_started', 'mode': 'demo'}

    @app.post('/api/demo/link')
    def link(body: Activation, request: Request):
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            result = c.execute(update(tokens).where(tokens.c.token_hash == digest(body.token), tokens.c.user_id == uid, tokens.c.expires_at > time.time(), tokens.c.consumed_at.is_(None), tokens.c.revoked == False).values(consumed_at=time.time()))
            if result.rowcount != 1:
                raise HTTPException(409, 'Código expirado, revogado ou já utilizado. Gere outro código.')
            c.execute(insert(links).values(user_id=uid, provider='web_demo', status='linked'))
        return {'status': 'linked', 'mode': 'demo'}

    @app.post('/api/demo/chat')
    def chat(body: DemoMessage, request: Request):
        with engine.connect() as c:
            uid = authenticate(request, c, write=True)['user_id']
            data = snapshot(c, uid)
            context = gemini_context(Profile.model_validate(data['profile']), body)
            preview = whatsapp_preview(reply(data['agent'], context['topic']))
            return {'reply': preview['text']['body'], 'mode': 'demo', 'stored': False, 'sent': False}

    providers.register(app, engine, snapshot, provider_config, transport)
    return app
