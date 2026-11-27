"""Server-only configuration. Flags are requests, not authorization to send data."""
import os
from dataclasses import dataclass, field

@dataclass(frozen=True)
class IntegrationConfig:
    gemini_enabled: bool = False
    whatsapp_enabled: bool = False
    gemini_key: str = field(default='', repr=False)
    gemini_model: str = ''
    whatsapp_secret: str = field(default='', repr=False)
    whatsapp_verify_token: str = field(default='', repr=False)
    whatsapp_business_number: str = field(default='', repr=False)

    @classmethod
    def from_environment(cls):
        return cls(
            gemini_enabled=os.getenv('GEMINI_ENABLED', 'false').lower() == 'true',
            whatsapp_enabled=os.getenv('WHATSAPP_ENABLED', 'false').lower() == 'true',
            gemini_key=os.getenv('GEMINI_API_KEY', ''),
            gemini_model=os.getenv('GEMINI_MODEL', ''),
            whatsapp_secret=os.getenv('WHATSAPP_APP_SECRET', ''),
            whatsapp_verify_token=os.getenv('WHATSAPP_VERIFY_TOKEN', ''),
            whatsapp_business_number=os.getenv('WHATSAPP_BUSINESS_NUMBER', ''),
        )
