"""Run both local services; Ctrl+C terminates only processes started here."""
import os
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

root=Path(__file__).resolve().parents[1]
node=shutil.which('node')
if not node or not (root/'frontend/node_modules/vite/bin/vite.js').exists():
    raise SystemExit('Instale as dependências conforme README.md antes de iniciar.')
for port in [8000,5173]:
    with socket.socket() as s:
        if s.connect_ex(('127.0.0.1',port))==0:
            raise SystemExit(f'Porta {port} em uso. Encerre a instância anterior; nenhum processo foi alterado.')
subprocess.run([sys.executable,'-m','alembic','upgrade','head'],cwd=root/'backend',check=True)
env={**os.environ,'APP_ORIGIN':'http://127.0.0.1:5173'}
children=[]
flags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0
try:
    children.append(subprocess.Popen([sys.executable,'-m','uvicorn','app.main:app','--host','127.0.0.1','--port','8000','--no-access-log'],cwd=root/'backend',env=env,creationflags=flags))
    children.append(subprocess.Popen([node,str(root/'frontend/node_modules/vite/bin/vite.js'),'--host','127.0.0.1'],cwd=root/'frontend',env=env,creationflags=flags))
    print('Nuvvi: http://127.0.0.1:5173 | Ctrl+C para encerrar.',flush=True)
    while all(p.poll() is None for p in children):time.sleep(.5)
except KeyboardInterrupt:
    pass
finally:
    for p in children:
        if p.poll() is None:p.terminate()
    for p in children:
        try:p.wait(timeout=5)
        except subprocess.TimeoutExpired:p.kill()
