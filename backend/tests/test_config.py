import pytest
from app.adapters.config import IntegrationConfig
from app.adapters.gemini import GeminiAdapter,IntegrationDisabled
from app.adapters.whatsapp import WhatsAppAdapter

def test_config_defaults_and_secrets_redacted(monkeypatch):
    monkeypatch.delenv('GEMINI_ENABLED',raising=False)
    monkeypatch.delenv('WHATSAPP_ENABLED',raising=False)
    monkeypatch.setenv('GEMINI_API_KEY','synthetic-test-key')
    config=IntegrationConfig.from_environment()
    assert not config.gemini_enabled and not config.whatsapp_enabled
    assert 'synthetic-test-key' not in repr(config)
    with pytest.raises(IntegrationDisabled):GeminiAdapter(config).generate()
    with pytest.raises(IntegrationDisabled):WhatsAppAdapter(config).send()
