# Status — 25/11/2026

Primeiro sprint implementado e validado localmente, com revisão visual baseada na referência AbacatePay. **25 testes backend no sprint inicial; 8 frontend e 6 E2E aprovados na revisão visual; build de produção aprovado.** Auditorias npm/pip do conjunto fixado sem vulnerabilidades conhecidas na validação inicial. Resultados e limites em TESTING.md; direção visual em DESIGN.md.

## Entregue

Landing, navegação mobile, conteúdos e minutas; onboarding de nove etapas; SQLite transacional via Alembic; sessão e CSRF; idempotência; edição versionada; exportação e exclusão; preferências determinísticas; vínculo e conversa sintéticos; tokens com TTL/hash/consumo único; fixtures e retenção dry-run; documentação e script que inicia os dois serviços.

Revisão visual: menu em cápsula, nova composição da landing, prévia interativa com troca de foco, seletor de tom, cartões e ilustrações próprias, FAQ, rodapé e acabamento unificado do onboarding e perfil. Marca, cores e fontes Nuvvi preservadas.

## Decisões pendentes

- Receber SVGs, favicon e 05_Interface: apenas PDF/Markdown foram localizados. Imagens do logo extraídas do PDF preservam o conceito anterior; variante do post 3D não adotada.
- Definir controlador/canal de contato e revisar minutas, retenção, acesso recuperável, backup e infraestrutura antes de dados reais.
- Implementar transporte oficial das integrações depois de revisar termos, elegibilidade de dados e custos. Não basta mudar flags.
- PostgreSQL, agendamentos, mídia, relatórios, recuperação de sessão e deployment público ficam para sprints seguintes.

## Retomada

Ler README, DECISIONS e TESTING. Conferir portas/processos antes de iniciar. Não presumir que os serviços permaneceram ligados. Usar `scripts/dev.ps1` ou o Python do virtualenv executando `scripts/dev.py`. Não incluir banco, virtualenv, node_modules, traces ou segredos no Git.
