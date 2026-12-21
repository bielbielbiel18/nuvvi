import os
import time

from fastapi import Request, Response, HTTPException
from pydantic import Field
from sqlalchemy import insert, delete, select

from app.db.models import handoffs, sessions, profiles
from app.domain.schemas import StrictModel
from app.security.session import authenticate, digest, opaque


class Transfer(StrictModel):
    code: str = Field(pattern=r'^[a-zA-Z0-9_-]{43}$')


def register(app, engine):
    @app.post('/api/me/transfer')
    def issue(request: Request):
        with engine.begin() as c:
            current = authenticate(request, c, write=True)
            answers = c.scalar(select(profiles.c.answers).where(profiles.c.user_id == current['user_id']))
            if answers.get('text_version') != '2026-12-v2':
                raise HTTPException(409, 'Revise os novos avisos em Editar meu perfil.')
            code = opaque()
            expiry = min(current['expires_at'], time.time() + 600)
            c.execute(delete(handoffs).where(handoffs.c.session_hash == current['token_hash']))
            c.execute(insert(handoffs).values(session_hash=current['token_hash'],
                                              code_hash=digest(code), expires_at=expiry))
            return {'code': code, 'expires_at': expiry}

    @app.delete('/api/me/transfer', status_code=204)
    def revoke(request: Request):
        with engine.begin() as c:
            current = authenticate(request, c, write=True)
            c.execute(delete(handoffs).where(handoffs.c.session_hash == current['token_hash']))

    @app.post('/api/transfer')
    def redeem(body: Transfer, request: Request, response: Response):
        with engine.begin() as c:
            target = authenticate(request, c, require_user=False, write=True)
            if target['user_id']:
                raise HTTPException(409, 'Este navegador já tem um perfil ativo.')
            now = time.time()
            source = c.execute(select(sessions).join(handoffs).where(
                handoffs.c.code_hash == digest(body.code), handoffs.c.expires_at > now,
                sessions.c.expires_at > now, sessions.c.user_id.is_not(None))).mappings().first()
            if not source or c.execute(delete(handoffs).where(
                    handoffs.c.code_hash == digest(body.code), handoffs.c.expires_at > now)).rowcount != 1:
                raise HTTPException(409, 'Código inválido, expirado ou já usado.')
            if c.execute(delete(sessions).where(sessions.c.token_hash.in_(
                    [target['token_hash'], source['token_hash']]))).rowcount != 2:
                raise HTTPException(409, 'A sessão mudou. Recarregue a página.')
            token = opaque()
            c.execute(insert(sessions).values(token_hash=digest(token), user_id=source['user_id'],
                      csrf_hash=target['csrf_hash'], expires_at=source['expires_at']))
        response.set_cookie('nuvvi_session', token, httponly=True, samesite='strict',
                            secure=os.getenv('COOKIE_SECURE') == 'true',
                            max_age=max(1, int(source['expires_at'] - now)), path='/api')
        return {'transferred': True}
