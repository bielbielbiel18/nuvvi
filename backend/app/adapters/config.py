"""Server-only configuration. Flags are requests, not authorization to send data."""
import os
import re
from dataclasses import dataclass, field

@dataclass(frozen=True)
class IntegrationConfig:
    gemini_enabled: bool = False
    whatsapp_enabled: bool = False
    gemini_key: str = field(default='', repr=False)
    gemini_model: str = ''
    free_project_confirmed: bool = False
    test_account_confirmed: bool = False
    whatsapp_token: str = field(default='', repr=False)
    whatsapp_phone_id: str = field(default='', repr=False)
    whatsapp_tester: str = field(default='', repr=False)
    whatsapp_secret: str = field(default='', repr=False)
    whatsapp_verify_token: str = field(default='', repr=False)
    whatsapp_business_number: str = field(default='', repr=False)

    @property
    def gemini_ready(self):
        return (self.gemini_enabled and self.free_project_confirmed and bool(self.gemini_key.strip())
                and self.gemini_model == 'gemini-3.1-flash-lite'
                and os.getenv('GOOGLE_GENAI_USE_VERTEXAI', '').lower() not in ('true', '1'))

    @property
    def whatsapp_ready(self):
        return (self.whatsapp_enabled and self.test_account_confirmed and
                all(len(s.strip()) >= 16 for s in (self.whatsapp_token, self.whatsapp_secret, self.whatsapp_verify_token))
                and len({self.whatsapp_token, self.whatsapp_secret, self.whatsapp_verify_token}) == 3
                and bool(re.fullmatch(r'[0-9]{5,24}', self.whatsapp_phone_id))
                and self.whatsapp_tester != self.whatsapp_business_number
                and all(re.fullmatch(r'[1-9][0-9]{7,14}', n) for n in
                        (self.whatsapp_tester, self.whatsapp_business_number)))

    @classmethod
    def from_environment(cls):
        return cls(
            gemini_enabled=os.getenv('GEMINI_ENABLED', 'false').lower() == 'true',
            whatsapp_enabled=os.getenv('WHATSAPP_ENABLED', 'false').lower() == 'true',
            free_project_confirmed=os.getenv('GEMINI_FREE_PROJECT_CONFIRMED') == 'true',
            test_account_confirmed=os.getenv('WHATSAPP_TEST_ACCOUNT_CONFIRMED') == 'true',
            whatsapp_token=os.getenv('WHATSAPP_ACCESS_TOKEN', ''),
            whatsapp_phone_id=os.getenv('WHATSAPP_PHONE_NUMBER_ID', ''),
            whatsapp_tester=os.getenv('WHATSAPP_TEST_RECIPIENT', ''),
            gemini_key=os.getenv('GEMINI_API_KEY', ''),
            gemini_model=os.getenv('GEMINI_MODEL', ''),
            whatsapp_secret=os.getenv('WHATSAPP_APP_SECRET', ''),
            whatsapp_verify_token=os.getenv('WHATSAPP_VERIFY_TOKEN', ''),
            whatsapp_business_number=os.getenv('WHATSAPP_BUSINESS_NUMBER', ''),
        )
