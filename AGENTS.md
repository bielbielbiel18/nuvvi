# Nuvvi

Leia README.md, docs/STATUS.md, docs/DECISIONS.md e docs/CLOUD.md ao retomar.

- React/TypeScript/Vite no frontend; FastAPI/SQLAlchemy/Alembic/SQLite no backend.
- Preserve a marca Nuvvi, paleta e fontes locais; AbacatePay é referência de composição, nunca de identidade.
- Modo demonstração usa somente dados fictícios; Gemini e WhatsApp estão desativados. Não adicionar n8n, IA local ou serviços pagos.
- Não versionar banco, sessões, `.env`, segredos, dependências, traces ou builds. Não apagar perfis existentes para testar: use banco temporário.
- Cloud: instalação `python3 scripts/setup.py`; prévia `.venv/bin/python scripts/cloud.py --origin <origem HTTPS exata>` na porta 3000. Obtenha a URL do ambiente, não invente um endereço.
- Testes backend: `cd backend && ../.venv/bin/python -m pytest -q`; frontend: `cd frontend && npm test && npm run build`. E2E usam `PLAYWRIGHT_BASE_URL` e exigem servidor com origem correspondente.
- Verifique processos/portas antes de iniciar servidores. Preserve prévias que o usuário está usando.
- Documente alterações e resultados reais em docs. Faça commit/push somente dentro do escopo autorizado e confira branch/remoto antes de enviar.
