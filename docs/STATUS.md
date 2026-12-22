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

## 30/11/2026 · Preparação de UI/UX

Quatro skills de projeto instaladas e reconhecidas pelo Codex. Três skills Vercel reutilizadas no perfil local. Tailwind, shadcn, Motion, Lucide, React Hook Form, Zod, ESLint e Prettier preparados no frontend npm existente. A configuração de marca usa os tokens originais e preserva as telas. Build, árvore npm, 26 testes Python, 8 testes Vitest e 6 testes Playwright aprovados. Dois apontamentos legados de tipagem registrados na baseline do lint. Detalhes em [SKILLS](SKILLS.md), [UI_LIBRARIES](UI_LIBRARIES.md), [DESIGN_SYSTEM](DESIGN_SYSTEM.md) e [DEPENDENCIES](DEPENDENCIES.md). A implementação visual aguarda autorização.

## Redesign visual de 03/12/2026

A implementação autorizada inclui a landing, a conversa demonstrativa, o questionário progressivo e a conclusão. Consulte o [relatório com as capturas comparativas](VITAL_INTELLIGENCE.md).
## 04/12/2026 · Mascote
Skill generate-avatar instalada em .agents/skills, motor MIT open-bot-avatar 0.5.2 integrado. Geometria aprovada pelo validador oficial strict. Consulte MASCOT.md e RESUME.md para reprodução e evidências.

Validação final do mascote: 9 testes Vitest, 7 fluxos Playwright, ESLint, TypeScript e build aprovados. A suíte de navegador usou limite de 120 s por teste.

## 14/12/2026 · The Icon V3

Landing compacta, formulário e conclusão implementados localmente. Validação strict da geometria, 9 testes Vitest, 8 Playwright, axe, build e lint aprovados. Consulte [relatório e evidências](WEBSITE_REDESIGN_V3.md).

## 14/12/2026 · Marca e questionário

Marca alinhada, chamada removida e formulário revisto localmente. Vitest (9) e Playwright (8) passaram. Veja [capturas e detalhes](WEBSITE_REDESIGN_V3.md).

## 21/12/2026 · Diário e continuidade

Implementados questionário adaptativo, diário de sete dias, plano por regras, transferência temporária e formatos offline de integração. [Detalhes](DIARIO.md).

Validação local em banco isolado com 31 testes de backend, 10 unitários de frontend e 10 fluxos de navegador aprovados. A implantação permanente segue pendente.

## 21/12/2026 · Integrações de teste

Testes externos implementados com as flags desligadas. Sem chamadas aos provedores, credenciais locais ou ativação de cobrança. Detalhes em [Integrações](INTEGRATIONS.md).

Validação local em 21/12/2026 com banco temporário e rede dos provedores simulada. Passaram 40 testes pytest, 10 Vitest, 11 fluxos Playwright, build, pip check e verificação interna do servidor. Há dois avisos de depreciação do cliente de testes Python. O SDK serializou pedidos em HTTP simulado. Foram testados limites, recusas, aceite separado, replay, cancelamento, fluxo assinado, fallback e isolamento de rotas. Isso não confirma credenciais, gratuidade de uma conta específica, aceitação ou entrega de mensagens pelos provedores.
