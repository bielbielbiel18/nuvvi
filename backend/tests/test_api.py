import hashlib
import hmac
import time
from concurrent.futures import ThreadPoolExecutor
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select,update,func
from app.main import create_app
from app.db.models import users,profiles,tokens,sessions,consents,agents,links,events
from app.security.session import digest
from app.domain.schemas import Profile
from app.domain.agent import configuration
from app.adapters.whatsapp import verify_signature,WhatsAppAdapter
from app.adapters.gemini import GeminiAdapter,IntegrationDisabled

def test_health_and_cookie(client):
    assert client.get('/api/health').json()['mode']=='demo'
    c=TestClient(client.app)
    r=c.get('/api/session')
    cookie=r.headers['set-cookie']
    assert 'HttpOnly' in cookie and 'SameSite=strict' in cookie and 'Path=/api' in cookie
    assert 'no-store' in r.headers['cache-control']

@pytest.mark.parametrize('field',['adult','privacy_consent','synthetic'])
def test_consent_eligibility(client,payload,field):
    payload[field]=False
    assert client.post('/api/onboarding',json=payload).status_code==422
    with client.app.state.engine.connect() as c: assert c.execute(select(func.count()).select_from(users)).scalar()==0

@pytest.mark.parametrize('change',[{'timezone':'wrong/zone'},{'wake_time':'25:00'},{'meal_times':['broken']},{'water_ml':-1},{'weight':80},{'primary_goal':'outro'},{'reminders':True},{'display_name':'x'*41}])
def test_validation(client,payload,change):
    assert client.post('/api/onboarding',json={**payload,**change}).status_code==422

def test_idempotence_and_restart(client,payload):
    a=client.post('/api/onboarding',json=payload)
    b=client.post('/api/onboarding',json=payload)
    assert a.status_code==b.status_code==201 and a.json()==b.json()
    assert client.post('/api/onboarding',json={**payload,'display_name':'Outra'}).status_code==409
    engine=client.app.state.engine
    restarted=create_app(str(engine.url))
    with TestClient(restarted) as other:
        other.cookies.update(client.cookies)
        assert other.get('/api/me/profile').json()['profile']['display_name']=='Alex fictício'
    restarted.state.engine.dispose()
    with engine.connect() as c: assert c.execute(select(func.count()).select_from(users)).scalar()==1

def test_isolation_authentication_export_delete(client,payload,app):
    client.post('/api/onboarding',json=payload)
    other=TestClient(app)
    assert other.get('/api/me/profile').status_code==401
    other.headers['Origin']='http://127.0.0.1:5173'
    other.headers['X-CSRF-Token']=other.get('/api/session').json()['csrf']
    other.headers['Idempotency-Key']='other-key-000000001'
    assert other.post('/api/onboarding',json={**payload,'display_name':'Lia fictícia'}).status_code==201
    assert other.get('/api/me/profile?user_id=Alex').json()['profile']['display_name']=='Lia fictícia'
    assert client.get('/api/me/profile').json()['profile']['display_name']=='Alex fictício'
    exported=client.get('/api/me/data').json()
    assert len(exported['consents'])==2
    assert 'token' not in str(exported)
    client.post('/api/me/activation-token')
    assert client.delete('/api/me/data').status_code==204
    assert client.get('/api/me/profile').status_code==401
    assert other.get('/api/me/profile').status_code==200
    with app.state.engine.connect() as c:
        assert c.execute(select(func.count()).select_from(users)).scalar()==1
        assert c.execute(select(func.count()).select_from(tokens)).scalar()==0

def test_csrf_origin_and_payload_limit(client,payload):
    assert client.post('/api/onboarding',json=payload,headers={'X-CSRF-Token':'bad'}).status_code==403
    assert client.post('/api/onboarding',json=payload,headers={'Origin':'https://evil.test'}).status_code==403
    assert client.post('/api/onboarding',content='x'*32769).status_code==413
    assert client.post('/api/onboarding',content='{broken').status_code==422
    assert client.get('/api/users').status_code==404

def test_edit_version_personalization_and_no_reminders(client,payload):
    client.post('/api/onboarding',json=payload)
    p={**payload,'tone':'direto','response_length':'médio','exercise':False,'activity':'ignored','reminders':False,'reminder_consent':True,'reminder_days':['seg'],'reminder_types':['água']}
    assert client.patch('/api/me/profile',json=p,headers={'If-Match':'99'}).status_code==409
    result=client.patch('/api/me/profile',json=p,headers={'If-Match':'1'})
    assert result.status_code==200
    d=result.json()
    assert d['version']==2 and d['agent']['tone']=='direto'
    assert not d['agent']['reminders_enabled'] and not d['profile']['reminder_consent']
    assert d['profile']['activity']==''
    response=client.post('/api/demo/chat',json={'topic':'organização'}).json()
    assert response['stored']==False and 'profissional' in response['reply']
    assert client.post('/api/demo/chat',json={'topic':'faça um diagnóstico'}).status_code==422

def test_overnight_time_and_reminder_consent():
    p=Profile(adult=True,privacy_consent=True,synthetic=True,primary_goal='beber água',sleep_time='23:00',wake_time='07:00',reminders=True,reminder_consent=True,reminder_days=['seg'],reminder_types=['água'])
    config=configuration(p,1)
    assert config['routine']['sleep_window_minutes']==480
    assert config['reminders_requested'] and not config['reminders_enabled']

def test_activation_hash_expiry_revocation_and_replay(client,payload):
    client.post('/api/onboarding',json=payload)
    a=client.post('/api/me/activation-token').json()['token']
    assert len(a)>=43
    with client.app.state.engine.connect() as c:
        t=c.execute(select(tokens)).mappings().one()
        assert t['token_hash']==digest(a) and a!=t['token_hash']
    b=client.post('/api/me/activation-token').json()['token']
    assert a!=b
    assert client.post('/api/demo/link',json={'token':a}).status_code==409
    with client.app.state.engine.begin() as c:c.execute(update(tokens).where(tokens.c.token_hash==digest(b)).values(expires_at=time.time()-1))
    assert client.get('/api/me/link-status').json()['status']=='expired'
    assert client.post('/api/demo/link',json={'token':b}).status_code==409
    token=client.post('/api/me/activation-token').json()['token']
    assert client.post('/api/demo/link',json={'token':token}).status_code==200
    assert client.post('/api/demo/link',json={'token':token}).status_code==409
    assert client.get('/api/me/link-status').json()=={'status':'linked','mode':'demo'}

def test_token_cannot_be_used_by_another_session(client,payload,app):
    client.post('/api/onboarding',json=payload)
    token=client.post('/api/me/activation-token').json()['token']
    b=TestClient(app);b.headers.update({'Origin':'http://127.0.0.1:5173','Idempotency-Key':'another-idempotent-key'})
    b.headers['X-CSRF-Token']=b.get('/api/session').json()['csrf']
    b.post('/api/onboarding',json=payload)
    assert b.post('/api/demo/link',json={'token':token}).status_code==409

def test_atomic_single_use_under_concurrency(client,payload):
    client.post('/api/onboarding',json=payload)
    token=client.post('/api/me/activation-token').json()['token']
    def consume(_):
        with TestClient(client.app) as c:
            c.cookies.update(client.cookies);c.headers.update(client.headers)
            return c.post('/api/demo/link',json={'token':token}).status_code
    with ThreadPoolExecutor(max_workers=2) as pool:
        assert sorted(pool.map(consume,range(2)))==[200,409]

def test_session_expiration(client,payload):
    client.post('/api/onboarding',json=payload)
    with client.app.state.engine.begin() as c:c.execute(update(sessions).values(expires_at=0))
    assert client.get('/api/me/data').status_code==401

def test_external_adapters_fail_closed_and_hmac(client,monkeypatch):
    monkeypatch.setenv('GEMINI_ENABLED','true');monkeypatch.setenv('WHATSAPP_ENABLED','true')
    for adapter,method in [(GeminiAdapter(),'generate'),(WhatsAppAdapter(),'send')]:
        with pytest.raises(IntegrationDisabled):getattr(adapter,method)()
    body=b'{"synthetic":true}';secret='test-only'
    sig='sha256='+hmac.new(secret.encode(),body,hashlib.sha256).hexdigest()
    assert verify_signature(body,sig,secret)
    assert not verify_signature(body+b' ',sig,secret)
    assert not verify_signature(body,'invalid',secret)
    assert not verify_signature(body,sig,'')
    assert client.get('/api/webhooks/whatsapp').status_code==503
    assert client.post('/api/webhooks/whatsapp',content=body).status_code==503

def test_rate_limit(client):
    results=[client.post('/api/demo/chat',json={'topic':'organização'}).status_code for _ in range(91)]
    assert results[-1]==429
