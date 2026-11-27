from .config import IntegrationConfig

class IntegrationDisabled(RuntimeError):
    pass

class GeminiAdapter:
    """Fail closed: no SDK/network path until terms and data review is complete."""
    def __init__(self, config=None):
        self.config = config or IntegrationConfig.from_environment()

    def generate(self, *, approved_context=None):
        if not self.config.gemini_enabled:
            raise IntegrationDisabled('Gemini desativado pela feature flag.')
        raise IntegrationDisabled('Gemini desativado. Exige revisão de dados, termos e configuração no servidor.')
