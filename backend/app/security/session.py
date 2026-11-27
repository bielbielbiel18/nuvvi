import hashlib
import hmac
import secrets
import time
from fastapi import HTTPException
from sqlalchemy import select
from app.db.models import sessions

def digest(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()

def opaque():
    return secrets.token_urlsafe(32)

def authenticate(request, connection, require_user=True, write=False):
    token = request.cookies.get('nuvvi_session', '')
    session = connection.execute(select(sessions).where(sessions.c.token_hash == digest(token), sessions.c.expires_at > time.time())).mappings().first()
    if not session or (require_user and not session['user_id']):
        raise HTTPException(401, 'Sua sessão expirou. Inicie uma nova demonstração.')
    if write and not hmac.compare_digest(session['csrf_hash'], digest(request.headers.get('x-csrf-token', ''))):
        raise HTTPException(403, 'Solicitação não autorizada.')
    return session
