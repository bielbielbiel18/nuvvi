import time
import httpx
from .preview import whatsapp_preview
import hashlib
import hmac
from .gemini import IntegrationDisabled
from .config import IntegrationConfig

def verify_signature(body: bytes, signature: str, secret: str) -> bool:
    if not signature.isascii() or not secret or not signature.startswith('sha256='):
        return False
    expected = 'sha256=' + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)


class WhatsAppAdapter:
    def __init__(self, config=None, *, transport=None):
        self.config = config or IntegrationConfig.from_environment()
        self.transport = transport

    def send(self, *, sender='', timestamp=0, text='', reserve=None):
        cfg = self.config
        if not cfg.whatsapp_ready or sender != cfg.whatsapp_tester or not reserve:
            raise IntegrationDisabled('WhatsApp de teste indisponível.')
        if not 0 <= time.time() - timestamp < 600 or not 0 < len(text) <= 1000 or not reserve():
            return False
        url = f'https://graph.facebook.com/v25.0/{cfg.whatsapp_phone_id}/messages'
        try:
            with httpx.Client(transport=self.transport, timeout=5, trust_env=False, follow_redirects=False) as client:
                result = client.post(url, headers={'Authorization': 'Bearer ' + cfg.whatsapp_token},
                                     json={**whatsapp_preview(text), 'to': sender})
            return result.is_success and bool(result.json()['messages'][0]['id'])
        except (httpx.HTTPError, KeyError, ValueError, IndexError, TypeError):
            return False
