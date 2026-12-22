"""Dedicated loopback ingress. Deploy behind TLS only after authorization."""
import os
from pathlib import Path

from starlette.responses import Response
from app.api.application import create_app
from app.api.providers import WEBHOOK


def create_webhook_app():
    url = os.environ.get('DATABASE_URL', '')
    path = Path(url.removeprefix('sqlite:///'))
    if not url.startswith('sqlite:///') or not path.is_absolute() or not path.is_file():
        raise RuntimeError('Use o caminho absoluto do mesmo SQLite da Nuvvi.')
    inner = create_app(url)
    if not inner.state.providers.whatsapp_ready:
        inner.state.engine.dispose()
        raise RuntimeError('Canal de teste incompleto ou desativado.')

    async def only_webhook(scope, receive, send):
        if scope['type'] == 'lifespan':
            await inner(scope, receive, send)
        elif scope['type'] == 'http' and scope['path'] == WEBHOOK and scope['method'] in ('GET', 'POST'):
            await inner(scope, receive, send)
        elif scope['type'] == 'websocket':
            await send({'type': 'websocket.close', 'code': 1008})
        else:
            await Response(status_code=404)(scope, receive, send)

    return only_webhook
