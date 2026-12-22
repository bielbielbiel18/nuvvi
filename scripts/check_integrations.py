"""Report local eligibility only. Never display values, open a database or call a provider."""
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))
from app.adapters.config import IntegrationConfig


def check():
    cfg = IntegrationConfig.from_environment()
    try:
        sdk = version('google-genai')
    except PackageNotFoundError:
        sdk = None
    print("SDK oficial do Google", sdk or "ausente")
    for name, requested, ready in [
        ("Gemini", cfg.gemini_enabled, cfg.gemini_ready and bool(sdk)),
        ("WhatsApp", cfg.whatsapp_enabled, cfg.whatsapp_ready)
    ]:
        status = "configuração local completa" if ready else "configuração incompleta" if requested else "desativado"
        print(name, status)
    print("Sem requisições externas. Faturamento, tipo de conta e validade das credenciais não verificados.")
    return int((cfg.gemini_enabled and (not sdk or not cfg.gemini_ready)) or
               (cfg.whatsapp_enabled and not cfg.whatsapp_ready))


if __name__ == '__main__':
    raise SystemExit(check())
