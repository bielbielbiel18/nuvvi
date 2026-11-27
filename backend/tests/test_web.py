from fastapi.testclient import TestClient
from app.web import create_web_app


def test_cloud_preview_serves_spa_assets_and_keeps_api_security(app, tmp_path):
    dist = tmp_path / 'dist'
    dist.mkdir()
    (dist / 'index.html').write_text('<html>Nuvvi test</html>', encoding='utf-8')
    (dist / 'app.js').write_text('console.log("Nuvvi");', encoding='utf-8')
    web = create_web_app(dist, str(app.state.engine.url))
    try:
        with TestClient(web) as client:
            for path in ['/', '/comecar', '/pronto', '/privacidade', '/termos', '/contato']:
                response = client.get(path)
                assert response.status_code == 200
                assert 'Nuvvi test' in response.text
                assert "script-src 'self'" in response.headers['content-security-policy']
            assert client.get('/app.js').status_code == 200
            for path in ['/api/missing', '/assets/missing.js', '/.env', '/unknown']:
                assert client.get(path).status_code == 404
            response = client.get('/api/health')
            assert response.json()['status'] == 'ok'
            assert "default-src 'none'" in response.headers['content-security-policy']
            assert client.post('/api/onboarding', headers={'Origin': 'https://evil.example'}, json={}).status_code == 403
    finally:
        web.state.engine.dispose()
