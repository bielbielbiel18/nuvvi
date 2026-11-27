"""Serve the built React application and the API on one Cloud preview port."""
import os
from pathlib import Path

from fastapi import HTTPException
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.staticfiles import StaticFiles

from app.api.application import create_app


class FrontendFiles(StaticFiles):
    async def get_response(self, path, scope):
        # Unknown API paths and missing assets must never return the SPA HTML.
        if path == 'api' or path.startswith('api/'):
            raise HTTPException(404)
        try:
            return await super().get_response(path, scope)
        except StarletteHTTPException as exc:
            if exc.status_code != 404:
                raise
        if path.strip('/') in {'', '.', 'comecar', 'pronto', 'privacidade', 'termos', 'contato'}:
            return await super().get_response('index.html', scope)
        raise HTTPException(404)


def create_web_app(frontend_directory=None, database_url=None):
    directory = Path(frontend_directory or os.getenv(
        'FRONTEND_DIST', str(Path(__file__).resolve().parents[2] / 'frontend' / 'dist')
    ))
    if not (directory / 'index.html').is_file():
        raise RuntimeError('Frontend ausente. Execute npm run build na pasta frontend.')
    app = create_app(database_url)

    @app.middleware('http')
    async def frontend_headers(request, call_next):
        response = await call_next(request)
        if not (request.url.path == '/api' or request.url.path.startswith('/api/')):
            response.headers['Content-Security-Policy'] = (
                "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
                "img-src 'self' data:; font-src 'self'; connect-src 'self'; "
                "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
            )
        return response

    app.mount('/', FrontendFiles(directory=str(directory)), name='frontend')
    return app
