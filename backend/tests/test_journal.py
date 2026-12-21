from fastapi.testclient import TestClient
from sqlalchemy import select, update
from app.db.models import daily, handoffs, sessions
from app.adapters.preview import gemini_context
from app.domain.schemas import Profile, DemoMessage


def browser(app):
    client = TestClient(app)
    client.headers['Origin'] = 'http://127.0.0.1:5173'
    client.headers['X-CSRF-Token'] = client.get('/api/session').json()['csrf']
    return client


def test_journal(client, payload, app):
    url = '/api/me/journal'
    assert client.get(url).status_code == 401
    client.post('/api/onboarding', json=payload)
    days = client.get(url).json()['days']
    assert len(days) == 7
    entry = dict(day=days[-1], version=1, water=250, meals=1, done=True, revision=0)
    for bad in [dict(day='1999-01-01'), dict(day='2099-01-01'), dict(water=-1),
                dict(meals=31), dict(user_id='wrong'), dict(done='true')]:
        assert client.patch(url, json=entry | bad).status_code == 422
    assert client.patch(url, json=entry, headers={'X-CSRF-Token':'bad'}).status_code == 403
    result = client.patch(url, json=entry).json()
    assert result['revision'] == 1
    assert client.patch(url, json=entry).status_code == 409
    entry.update(revision=1, water=500)
    assert client.patch(url, json=entry).json()['revision'] == 2
    assert client.patch(url, json=entry).status_code == 409
    assert client.get('/api/me/data').json()['journal'][0]['water'] == 500
    other = browser(app)
    other.post('/api/onboarding', json=payload, headers={'Idempotency-Key':'other-journal-0001'})
    assert other.get(url).json()['entries'] == []
    client.delete('/api/me/data')
    with app.state.engine.connect() as c:
        assert c.execute(select(daily)).first() is None


def test_transfer(client, payload, app):
    client.post('/api/onboarding', json=payload)
    other = browser(app)
    issue = '/api/me/transfer'
    send = lambda code: other.post('/api/transfer', json={'code':code})
    old = client.post(issue).json()['code']
    code = client.post(issue).json()['code']
    assert send(old).status_code == 409
    assert client.delete(issue).status_code == 204
    assert send(code).status_code == 409
    code = client.post(issue).json()['code']
    with app.state.engine.begin() as c:
        c.execute(update(handoffs).values(expires_at=0))
        expiry = c.scalar(select(sessions.c.expires_at).where(sessions.c.user_id.is_not(None)))
    assert send(code).status_code == 409
    code = client.post(issue).json()['code']
    assert code not in client.get('/api/me/data').text
    assert send(code).status_code == 200
    assert browser(app).post('/api/transfer',json={'code':code}).status_code == 409
    assert client.get('/api/me/profile').status_code == 401
    assert other.get('/api/me/profile').json()['profile']['display_name'] == payload['display_name']
    with app.state.engine.connect() as c:
        assert c.scalar(select(sessions.c.expires_at).where(sessions.c.user_id.is_not(None))) == expiry
    assert other.delete('/api/me/data').status_code == 204


def test_adaptive_profile(client, payload):
    p = payload | dict(water_anchor='na pausa', planning='na véspera', favorites='fictício')
    d = client.post('/api/onboarding',json=p).json()
    assert d['profile']['water_anchor'] == d['profile']['planning'] == 'sem preferência'
    p.update(irregular=True,primary_goal='beber água')
    d = client.patch('/api/me/profile',json=p,headers={'If-Match':'1'}).json()
    assert 'pausa' in d['agent']['plan']['habit']
    assert 'véspera' in d['agent']['plan']['organization']
    assert 'fictício' not in str(gemini_context(Profile(**p),DemoMessage(topic='hidratação')))
    assert 'pausa' in client.post('/api/demo/chat',json={'topic':'hidratação'}).json()['reply']


def test_previous_consent_retains_export_requires_update_for_diary(client, payload):
    client.post('/api/onboarding', json=payload | {'text_version': '2026-11-v1'})
    assert client.get('/api/me/data').status_code == 200
    assert client.post('/api/me/transfer').status_code == 409
    day = client.get('/api/me/journal').json()['days'][-1]
    entry = dict(day=day, version=1, water=250, meals=1, done=True, revision=0)
    assert client.patch('/api/me/journal',json=entry).status_code == 409
    assert client.patch('/api/me/profile',json=payload,headers={'If-Match':'1'}).status_code == 200
    assert client.patch('/api/me/journal',json=entry | {'version':2}).status_code == 200


def test_upgrade_preserves_profiles_and_releases_file(tmp_path, monkeypatch):
    from alembic import command
    from alembic.config import Config
    from sqlalchemy import inspect
    from app.db.connection import make_engine
    from app.db.models import profiles
    from app.fixtures import seed

    path = tmp_path / 'upgrade.db'
    url = 'sqlite:///' + path.as_posix()
    monkeypatch.setenv('DATABASE_URL', url)
    cfg = Config('alembic.ini')
    command.upgrade(cfg, '001')
    engine = make_engine(url)
    try:
        assert seed(engine) == 2
        with engine.connect() as c:
            before = c.execute(select(profiles).order_by(profiles.c.user_id)).all()
        command.upgrade(cfg, 'head')
        command.upgrade(cfg, 'head')
        with engine.connect() as c:
            assert c.execute(select(profiles).order_by(profiles.c.user_id)).all() == before
        assert {'daily_entries', 'session_handoffs'} <= set(inspect(engine).get_table_names())
    finally:
        engine.dispose()
    path.rename(tmp_path / 'verified.db')
