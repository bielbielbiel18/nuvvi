# Validação executada — 25/11/2026

Ambiente real: Windows, Python 3.10.11, Node 24.14.0; Chromium instalado localmente, reutilizado por `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Não houve uso de WhatsApp, Gemini ou envio de mensagens externas.

## Resultados

| Verificação | Resultado |
| --- | --- |
| pytest | 25 testes aprovados |
| Vitest + Testing Library | 8 testes aprovados |
| Playwright | 6 testes aprovados na suíte completa após revisão visual |
| TypeScript + build Vite | aprovado |
| npm audit (incluindo dependências de desenvolvimento) | zero vulnerabilidades conhecidas após atualização |
| pip-audit sobre requirements.lock | zero vulnerabilidades conhecidas |
| pip check | nenhuma incompatibilidade de dependências |
| Migração Alembic 001 | aplicada no banco local e em bancos temporários dos testes |
| scripts/dev.py | iniciou backend e frontend; `/api/health` respondeu 200 via proxy |

## Cobertura real

Revisão visual AbacatePay/Nuvvi: executados novamente os 8 testes unitários frontend, build TypeScript/Vite e os 6 E2E. Inclui troca de foco do perfil ilustrativo, preservação desse foco entre painéis, conversa correspondente, mudança de tom e fechamento do menu por Escape. Capturas atualizadas e inspeção visual do desktop, celular, seções e onboarding. Backend e dependências não foram modificados; pytest e auditorias acima correspondem à validação inicial do sprint.

Backend: recusa de consentimento, elegibilidade 18+, declaração sintética, timezone/horários inválidos, campos não permitidos, limites de texto, validação de refeições e água, idempotência e conflito de payload, persistência ao recriar a aplicação/engine usando o mesmo SQLite, isolamento entre dois clientes, autorização, exportação, exclusão em cascata, CSRF, origem maliciosa, limite de corpo, JSON malformado, edição com controle de versão, normalização dos campos condicionais, janela de sono atravessando meia-noite, preferências determinísticas, chat sem armazenamento, hash de token, TTL, revogação, replay, tentativa em outra sessão, consumo concorrente com dois clientes, expiração da sessão, rate limit, HMAC válido/inválido, adaptadores desativados mesmo com flags true, segredos omitidos de repr, seed idempotente e retenção dry-run/aplicada em banco temporário.

Frontend unitário: validação de elegibilidade/consentimento/objetivos/síntese, remoção de campos dependentes, escolha de lembretes, fuso inválido, labels e descrição acessíveis, seleção múltipla e aceite não marcado previamente.

Navegador: landing em 375, 768 e 1440 px sem overflow horizontal; menu mobile; nove etapas, voltar à revisão, edição de categoria, campos condicionais, bloqueio sem confirmação, perfil persistido após reload, edição após cadastro, vínculo simulado, conversa personalizada, exportação e exclusão. O teste simula perda de resposta **depois de o servidor gravar** e repete a tentativa: cadastro completa sem duplicação. Foco por teclado e prefers-reduced-motion também verificados.

Axe executado com regras WCAG 2 A/AA, 2.1 AA e 2.2 AA nas três larguras da landing, revisão mobile e conclusão/conversa: nenhuma violação detectada nesses estados. Isso não equivale a auditoria humana completa nem certificação WCAG. Contraste calculado: floresta/branco 12,07:1; grafite/lima 12,59:1; grafite/esmeralda 6,28:1; texto secundário/fundo natural 5,83:1. Foco visível, labels nativos e erros com role=alert; mensagens de consentimento vinculadas via aria-describedby aos controles correspondentes.

## Correções feitas durante a validação

- Corrigida tipagem do retorno HTTP 204 no cliente da API.
- Atualizadas dependências que o primeiro audit identificou como vulneráveis; novas versões fixadas e testadas.
- Corrigido seletor ambíguo do teste de horário de refeição.
- Corrigidos destaque do título e legenda cortada no hero mobile.
- Erros de formulário são limpos ao alterar respostas; mensagens ficam associadas aos controles de consentimento/objetivo.
- Captura da conclusão reposiciona a página no topo para não registrar o link de salto fora da viewport em full-page screenshot.
- Na revisão visual, corrigido o contraste do texto Nutrição/Vida/Vitalidade no celular, ampliados textos pequenos e áreas de toque dos controles da prévia.
- O teste do questionário passou a aguardar a etapa visível entre cliques consecutivos em Continuar, corrigindo uma falha de sincronização observada na execução automatizada.

## Evidências e limites

Capturas reais: `screenshots/landing-desktop.png`, `landing-375.png`, `landing-768.png`, `landing-1440.png`, `onboarding-375.png`, `profile-1440.png`.

pytest ainda emite dois avisos de depreciação de dependências de teste (httpx/Starlette e alias BlockingPortal do anyio); não houve falhas. Foram executados build e testes no Windows, não Linux/macOS, Safari ou dispositivo físico. PostgreSQL, HTTPS público, recuperação de sessão, entrega real de WhatsApp, chamadas de Gemini, agendamentos, mídia e load testing não foram testados porque não foram implementados/habilitados. Não há garantia de custo zero de operação ou de conformidade jurídica. Traces de testes podem conter cookies sintéticos e por isso ficam ignorados pelo Git; não são parte da entrega pública.
