"""Only a choice among reviewed suggestions may leave this adapter."""
import json
import threading
import time
from typing import Literal

import httpx
from pydantic import BaseModel, ConfigDict
from .config import IntegrationConfig
from .preview import gemini_context
from app.domain.schemas import DemoMessage, Profile


class IntegrationDisabled(RuntimeError):
    pass


class Selection(BaseModel):
    model_config = ConfigDict(extra='forbid')
    choice: Literal['routine', 'pause', 'visual']


OPTIONS = {
    'organização': {
        'routine': 'Revisar o que já está na cozinha antes de planejar compras.',
        'pause': 'Usar uma pausa para planejar a próxima refeição.',
        'visual': 'Deixar uma lista de compras em um lugar visível.',
    },
    'hidratação': {
        'routine': 'Associar a garrafa de água ao início de uma atividade habitual.',
        'pause': 'Lembrar da garrafa na próxima pausa.',
        'visual': 'Deixar uma garrafa em um lugar visível.',
    },
}


class GeminiAdapter:
    def __init__(self, config=None, *, transport=None):
        self.config = config or IntegrationConfig.from_environment()
        self.transport = transport
        self.lock = threading.Lock()
        self.failures = 0
        self.resume_at = 0.0

    def generate(self, *, profile: Profile = None, message: DemoMessage = None, reserve=None):
        if not self.config.gemini_ready or not profile or not message or not reserve:
            raise IntegrationDisabled('Gemini indisponível.')
        if message.topic not in OPTIONS or not self.lock.acquire(blocking=False):
            return None
        try:
            if time.monotonic() < self.resume_at:
                return None
            context = gemini_context(profile, message)
            choices = OPTIONS[message.topic]
            for attempt in range(2):
                if not reserve():
                    return None
                try:
                    selected = self._request(context, choices)
                    self.failures = 0
                    return choices[selected.choice]
                except Exception as exc:
                    if getattr(exc, 'code', None) == 429 and not attempt:
                        time.sleep(0.4)
                        continue
                    self.failures += 1
                    if self.failures >= 3:
                        self.resume_at = time.monotonic() + 120
                        self.failures = 0
                    return None
        finally:
            self.lock.release()

    def _request(self, context, choices):
        from google import genai
        from google.genai import types

        prompt = json.dumps({'context': context, 'options': choices}, ensure_ascii=False)
        with httpx.Client(transport=self.transport, timeout=6, trust_env=False, follow_redirects=False) as http:
            options = types.HttpOptions(
                base_url='https://generativelanguage.googleapis.com',
                api_version='v1beta', timeout=6000, httpx_client=http,
                retry_options=types.HttpRetryOptions(attempts=1))
            with genai.Client(vertexai=False, api_key=self.config.gemini_key, http_options=options) as client:
                response = client.models.generate_content(
                    model=self.config.gemini_model, contents=prompt,
                    config=types.GenerateContentConfig(
                        system_instruction='Escolha apenas a opção de organização cotidiana mais adequada ao contexto fictício. Nunca prescreva ou invente ações.',
                        response_mime_type='application/json', response_schema=Selection,
                        max_output_tokens=128, temperature=0,
                        thinking_config=types.ThinkingConfig(thinking_level='minimal')))
        if not response.candidates or response.candidates[0].finish_reason != 'STOP':
            raise ValueError('Resposta incompleta')
        return Selection.model_validate_json(response.text)
