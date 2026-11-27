"""Single-port preview; APP_ORIGIN must be the exact private Cloud preview URL."""
import argparse
import os
from pathlib import Path
import subprocess
import sys
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--origin', default=os.getenv('APP_ORIGIN'), required=not os.getenv('APP_ORIGIN'))
parser.add_argument('--port', type=int, default=3000)
parser.add_argument('--host', default='0.0.0.0')
args = parser.parse_args()
origin = args.origin.rstrip('/')
parts = urlsplit(origin)
local = parts.hostname in {'127.0.0.1', 'localhost', '::1'}
if (parts.scheme not in {'http', 'https'} or not parts.hostname or parts.username
        or parts.password or parts.query or parts.fragment or parts.path
        or (not local and parts.scheme != 'https')):
    parser.error('--origin deve ser a origem HTTPS exata da prévia, sem caminho ou credenciais.')
if not 1 <= args.port <= 65535:
    parser.error('Porta inválida.')
if not (root / 'frontend/dist/index.html').is_file():
    parser.error('Execute python scripts/setup.py antes de iniciar.')
env = {**os.environ, 'APP_ORIGIN': origin, 'COOKIE_SECURE': str(parts.scheme == 'https').lower()}
subprocess.run([sys.executable, '-m', 'alembic', 'upgrade', 'head'], cwd=root / 'backend', env=env, check=True)
print(f'Nuvvi: porta {args.port}, origem autorizada {origin}. Ctrl+C para encerrar.', flush=True)
raise SystemExit(subprocess.call([
    sys.executable, '-m', 'uvicorn', 'app.web:create_web_app', '--factory',
    '--host', args.host, '--port', str(args.port), '--no-access-log',
], cwd=root / 'backend', env=env))
