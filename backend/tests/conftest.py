import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import pytest
from alembic.config import Config
from alembic import command
from fastapi.testclient import TestClient
from app.main import create_app

@pytest.fixture
def app(tmp_path, monkeypatch):
    url='sqlite:///'+(tmp_path/'test.db').as_posix()
    monkeypatch.setenv('DATABASE_URL',url)
    monkeypatch.setenv('APP_ORIGIN','http://127.0.0.1:5173')
    config=Config('alembic.ini')
    command.upgrade(config,'head')
    app=create_app(url)
    yield app
    app.state.engine.dispose()

@pytest.fixture
def client(app):
    with TestClient(app) as c:
        c.headers['Origin']='http://127.0.0.1:5173'
        c.headers['X-CSRF-Token']=c.get('/api/session').json()['csrf']
        c.headers['Idempotency-Key']='test-key-0000000001'
        yield c

@pytest.fixture
def payload():
    return {'adult':True,'privacy_consent':True,'synthetic':True,'primary_goal':'organizar refeições','display_name':'Alex fictício'}
