"""Install the locked dependencies and build Nuvvi in a fresh checkout."""
import os
from pathlib import Path
import shutil
import subprocess
import sys
import venv

root = Path(__file__).resolve().parents[1]
npm = shutil.which('npm.cmd' if os.name == 'nt' else 'npm')
if not npm:
    raise SystemExit('Instale Node.js 22+ (recomendado: 24) e npm antes de continuar.')
virtualenv = root / '.venv'
python = virtualenv / ('Scripts/python.exe' if os.name == 'nt' else 'bin/python')
if not python.exists():
    venv.EnvBuilder(with_pip=True).create(virtualenv)
subprocess.run([str(python), '-m', 'pip', 'install', '-r', str(root / 'backend/requirements.lock')], check=True)
subprocess.run([npm, 'ci'], cwd=root / 'frontend', check=True)
subprocess.run([npm, 'run', 'build'], cwd=root / 'frontend', check=True)
subprocess.run([str(python), '-m', 'alembic', 'upgrade', 'head'], cwd=root / 'backend', check=True)
print('Dependências, build e banco preparados. Consulte docs/CLOUD.md para iniciar.')
