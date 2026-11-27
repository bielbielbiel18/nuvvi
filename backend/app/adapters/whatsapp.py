import hashlib
import hmac
from .gemini import IntegrationDisabled
from .config import IntegrationConfig

def verify_signature(body: bytes, signature: str, secret: str) -> bool:
    if not secret or not signature.startswith('sha256='):
        return False
    expected = 'sha256=' + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)

class WhatsAppAdapter:
    def __init__(self, config=None):
        self.config = config or IntegrationConfig.from_environment()

    def send(self, *args, **kwargs):
        if not self.config.whatsapp_enabled:
            raise IntegrationDisabled('WhatsApp desativado pela feature flag.')
        raise IntegrationDisabled('Canal oficial desativado. Nenhum envio externo é permitido neste sprint.')
