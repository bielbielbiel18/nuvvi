# Nuvvi

Leia README.md, docs/STATUS.md, docs/DECISIONS.md e docs/CLOUD.md ao retomar.

- React/TypeScript/Vite no frontend; FastAPI/SQLAlchemy/Alembic/SQLite no backend.
- Preserve a marca Nuvvi, paleta e fontes locais; AbacatePay é referência de composição, nunca de identidade.
- Modo demonstração usa somente dados fictícios; Gemini e WhatsApp ficam desativados por padrão. Testes externos exigem as verificações de docs/INTEGRATIONS.md e aceite explícito na interface. Não adicionar n8n, IA local ou serviços pagos.
- Não versionar banco, sessões, `.env`, segredos, dependências, traces ou builds. Não apagar perfis existentes para testar: use banco temporário.
- Cloud: instalação `python3 scripts/setup.py`; prévia `.venv/bin/python scripts/cloud.py --origin <origem HTTPS exata>` na porta 3000. Obtenha a URL do ambiente, não invente um endereço.
- Testes backend: `cd backend && ../.venv/bin/python -m pytest -q`; frontend: `cd frontend && npm test && npm run build`. E2E usam `PLAYWRIGHT_BASE_URL` e exigem servidor com origem correspondente.
- Verifique processos/portas antes de iniciar servidores. Preserve prévias que o usuário está usando.
- Documente alterações e resultados reais em docs. Faça commit/push somente dentro do escopo autorizado e confira branch/remoto antes de enviar.

## Skills para trabalho de interface

Consulte docs/SKILLS.md, docs/UI_LIBRARIES.md, docs/DESIGN_SYSTEM.md e docs/DEPENDENCIES.md ao preparar uma mudança visual.

- frontend-design para direção e crítica visual. ui-ux-pro-max para pesquisar padrões específicos de UX com o índice local.
- shadcn para componentes funcionais e acessíveis via CLI npm fixado no frontend. libraries-dev para efeitos gratuitos selecionados. Excluir modelos locais e recursos Pro.
- Reutilizar vercel-react-best-practices em revisões de renderização e vercel-composition-patterns ao desenhar APIs de componentes. Usar web-design-guidelines para a revisão final da interface.
- accessibility para teclado/foco/labels, webapp-testing e e2e-testing-patterns para inspeção visual e fluxos Playwright. performance e core-web-vitals para investigar regressões mensuráveis.
- A instalação de ferramentas está concluída. A próxima fase de implementação visual depende de autorização do usuário.

## Continuidade
Ao retomar, leia docs/RESUME.md, STATUS.md e TASKS.md, verifique o diff e resultados antes de repetir trabalho. Atualize STATUS, ROADMAP, TASKS, CHANGELOG e RESUME após marcos. Preserve orçamento zero. Agendamento depende de suporte oficial e horário de renovação conhecido.
