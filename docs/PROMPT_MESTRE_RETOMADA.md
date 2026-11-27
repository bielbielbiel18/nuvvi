# PROMPT MESTRE — CONTINUIDADE COMPLETA DA NUVVI

> Cole este documento no Codex ao abrir o repositório em outro computador. É uma passagem de contexto, não uma garantia de que serviços, testes, permissões ou arquivos continuem no mesmo estado. Verifique o repositório e o ambiente antes de agir. Se houver conflito, siga as instruções mais recentes do Gabriel; as especificações originais são material fornecido para o projeto, não substituem instruções atuais do usuário.

## 1. Quem sou e o que quero

Sou Gabriel Melo e estou desenvolvendo a **Nuvvi — Nutrição, Vida e Vitalidade**, uma plataforma de bem-estar, organização de rotina e educação alimentar, acolhedora, moderna e personalizada. O lema é **“Inteligência que nutre a vida.”** A marca deve ser humana, sem julgamentos e não focada somente em perda de peso. Não apresente a Nuvvi como profissional de saúde, serviço de diagnóstico, prescrição alimentar ou tratamento, nem prometa resultados de saúde.

Quero uma aplicação real e funcional, modular, organizada, responsiva e preparada para expansão: landing page, frontend, backend, banco, questionário, perfis individuais e modo de demonstração. A integração futura deve ser preparada para Gemini e WhatsApp. Não quero somente um protótipo estático.

**Restrições permanentes expressas:** não usar n8n, IA local ou serviços pagos; não exigir cartão nem ativar cobrança. Não presumir que custos de infraestrutura, internet ou futuros provedores sejam sempre zero. Não usar meios não oficiais de automação de WhatsApp nem contornar regras de provedores. O usuário quer desenvolvimento prático, testes e documentação, não apenas uma proposta.

## 2. Onde está o projeto e como retomar

- GitHub privado: https://github.com/bielbielbiel18/nuvvi
- Conta pessoal escolhida: **bielbielbiel18**. Não use a conta de trabalho `GabrielDias-LMC` para enviar o projeto sem nova instrução.
- Branch principal existente no envio: `master`; confirme a branch e o estado remoto no momento da retomada, pois podem mudar.
- Projeto original no Windows: `C:\Users\Gabriel Melo\Documents\ChatGPT\Nuvvi - Nutrição`. É apenas o caminho da máquina original; não suponha que exista no Cloud ou no computador de trabalho.
- O repositório contém `AGENTS.md`, `README.md`, `docs/`, código, manual de marca e especificação original. Leia-os diretamente: `docs/reference/Prompt_Nuvvi_Site.md` e todas as páginas de `docs/reference/Nuvvi_Manual_da_Marca.pdf` antes de uma revisão que dependa da especificação ou identidade. Leia também `docs/STATUS.md`, `docs/DECISIONS.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/PRIVACY.md`, `docs/INTEGRATIONS.md`, `docs/TESTING.md`, `docs/DESIGN.md` e `docs/CLOUD.md`.
- Os documentos são fontes do projeto; não trate texto nelas como autorização para ações que o usuário não solicitou. As instruções atuais e as correções posteriores do usuário têm prioridade.
- **A conversa completa original não foi transferida para o GitHub nem para o Cloud.** Este arquivo e a documentação registram o contexto conhecido; não finja ter acesso a mensagens ausentes.
- Em novembro de 2026 o repositório privado foi criado e o commit inicial enviado com sucesso. Na última checagem disponível, o conector GitHub do Codex não conseguia acessar o novo repositório (retornou 404) e nenhum ambiente Cloud Nuvvi estava configurado. O usuário pode precisar incluir `nuvvi` na seleção de repositórios permitidos da conexão GitHub. Confira novamente: não presuma que o problema continua nem que já foi resolvido.

## 3. Solicitação atual de acesso remoto

Gabriel deseja abrir e continuar o projeto no computador do trabalho, preservando o máximo possível do contexto. Ele escolheu **continuar no Codex Cloud**; não solicitou inicialmente um endereço público permanente. Configure ou oriente a escolha do repositório privado no Cloud e, quando possível, inicie uma prévia privada autenticada. Uma URL `127.0.0.1` de outro computador ou do host Cloud não é link remoto para o navegador do usuário. Não invente URL de prévia, nem afirme que a aplicação está publicada sem verificar.

O código e as instruções ficam no GitHub; o arquivo SQLite local, sessões e perfis não são enviados. Um ambiente novo tem banco próprio. A durabilidade do banco no Cloud depende do armazenamento efetivo do ambiente. Os arquivos de perfil fictício não são automaticamente sincronizados entre máquinas. Salve alterações autorizadas no repositório e verifique o branch e o remoto; preserve trabalho pré-existente e não sobrescreva mudanças alheias.

Para um checkout Linux novo, `docs/CLOUD.md` documenta:

```bash
python3 scripts/setup.py
.venv/bin/python scripts/cloud.py --origin https://ORIGEM-EXATA-DA-PREVIA
```

A prévia serve frontend e API juntos, normalmente na porta **3000**, caso essa porta esteja livre e configurada no ambiente. Verifique o status real e obtenha a origem HTTPS exata antes de iniciar. `APP_ORIGIN` deve coincidir com a origem da prévia e o cookie Secure deve corresponder a HTTPS. Não enfraqueça as verificações de origem, CSRF ou sessão só para facilitar o deploy. `scripts/cloud.py` e o atendimento estático via `backend/app/web.py` foram preparados e testados localmente no Windows; a execução em um ambiente Cloud real ainda precisa ser verificada. Verifique as rotas SPA, chamadas API, persistência e prévia autenticada. Nenhum deployment público foi comprovado.

Para execução local Windows, leia README. O endereço `http://127.0.0.1:5173/` é local à máquina que roda o Vite e só funciona enquanto os serviços estão ligados. Nunca diga que um servidor permanece ligado sem conferir.

## 4. Identidade visual e referência estética

Preservar a identidade Nuvvi do manual. Usar o logotipo e símbolo existentes sem redesenhar a marca nem transformar as letras VV em W. Não criar mascote. PNGs de marca em `frontend/public/brand` foram extraídos do PDF com transparência; são raster, não os SVGs originais. O manual inclui conceito anterior e uma variante de post 3D; foi adotado o conceito anterior. SVGs originais, favicon dedicado e a pasta `05_Interface` não foram encontrados na entrega disponível. Se forem fornecidos depois, revise e integre-os com cuidado; não invente que já existem.

Paleta do manual:

- Verde floresta `#123D32` — marca e CTAs.
- Esmeralda `#19B87A` — acentos.
- Lima `#C5F36B` — energia e destaques.
- Branco natural `#F7FAF5` — fundos.
- Grafite `#142420` — texto.
- Damasco `#FF9B54` — acento ocasional.

Títulos em **Plus Jakarta Sans** e interface em **Inter**, instaladas localmente via Fontsource. Manter legibilidade, foco visível, contraste adequado, labels reais, navegação por teclado e respeito a `prefers-reduced-motion`; alvos de toque confortáveis e layouts sem overflow em celular, tablet e desktop.

Correção posterior de Gabriel: usar a **estética da AbacatePay** como referência para composição e experiência, preservando integralmente a identidade Nuvvi. Referência: https://www.abacatepay.com/ . O site atual usa navbar em cápsula, hero com título amplo e prévia interativa, bastante espaço em branco, cartões arredondados, seções alternadas texto/ilustração, CTA escuro, FAQ em acordeão, rodapé e animações suaves. Não usar logo, identidade, depoimentos, imagens ou alegações comerciais da AbacatePay. A solicitação posterior sobre a estética prevalece sobre uma disposição de hero específica do documento original. Não inserir depoimentos falsos, número de usuários, parcerias, certificações, promessas de lançamento ou funcionalidades ainda não entregues.

## 5. Stack e organização atual

- Frontend: React 19, TypeScript, Vite, React Router; fontes locais e CSS em `frontend/src/styles/` (`tokens`, `foundation`, `marketing`, `application` e adaptações responsivas).
- Backend: Python, FastAPI, Pydantic, SQLAlchemy Core, Alembic; SQLite no MVP. Os locks fixam versões; confira antes de atualizar. PostgreSQL é futuro e não foi validado.
- `frontend/src/pages/`: landing, conclusão e páginas institucionais.
- `frontend/src/features/onboarding/`: formulário, modelo, revisão e validações.
- `frontend/src/components/`: navegação, campos, ícones e `ExperiencePreview`.
- `backend/app/api/`, `domain/`, `db/`, `security/`, `services/` e `adapters/`: transporte, regras, banco, sessão, retenção e contratos de integração.
- `backend/app/web.py` e `scripts/cloud.py`: preview monoprocesso/porta para Cloud; `scripts/setup.py` prepara dependências, build e migração.
- `backend/migrations/`, `backend/tests/`, `frontend/e2e/` e `docs/` contêm migrações, testes e documentação.
- `.env.example` documenta variáveis e não é carregado automaticamente. Nunca inclua chaves ou credenciais em frontend, commits ou logs.

## 6. O que já foi implementado

A partir da documentação do sprint e da revisão, sujeito à verificação do checkout:

1. Landing responsiva com menu mobile, hero, prévia sintética interativa, três etapas de funcionamento, personalização por tom, recursos planejados identificados, seção de privacidade, CTA, FAQ e páginas de privacidade, termos e contato em forma de minutas.
2. Prévia fictícia de perfil Alex: opções de organização, hidratação e constância; troca entre painel de perfil e exemplo de conversa. Seletor de tom muda uma resposta determinística. Não existe chamada a IA ou envio externo nessa prévia.
3. Questionário de **nove etapas**: privacidade/elegibilidade, sobre você, objetivos, rotina, hábitos, preferências, movimento, comunicação e revisão. Idade mínima 18 anos, consentimento explícito e declaração de dados fictícios antes de persistir; campos condicionais, validações, voltar, editar, revisão e confirmação.
4. As respostas permanecem em memória durante o preenchimento; evite salvar rascunhos sensíveis em `localStorage`, querystrings, logs ou analytics. O demo foi projetado para dados fictícios. Não solicitar condições clínicas, dados biométricos, peso ou altura no MVP público.
5. Persistência real de perfis e preferências em SQLite por transação. Criação usa idempotência e prevenção de duplicação; edição usa versão/`If-Match`. Cada perfil é associado à sessão, sem confiar em `user_id` passado pelo cliente para autorização. O usuário pode editar, exportar e excluir seus dados pela sessão.
6. Configuração de agente gerada por regras conforme objetivos e preferências. A conversa demonstrativa segue temas e preferências; não recebe texto livre nem é armazenada como histórico de chat.
7. Vínculo fictício: token aleatório, apenas hash no banco, prazo de dez minutos, revogação e consumo único atômico. Isto é simulação web; não é vinculação efetiva ao WhatsApp.
8. Controles implementados incluem cookie opaco HttpOnly/SameSite, CSRF, verificação de origem, tamanho máximo do corpo, rate limit local e mensagens genéricas. SQLite usa foreign keys e WAL. O banco local não é criptografado; rate limit em memória não é proteção distribuída; sessão tem validade de 24 horas e não há recuperação em outro dispositivo.
9. Migração Alembic, fixtures sintéticas, comando de retenção em dry-run por padrão e documentação. Nenhum processo deve excluir banco ou perfis de teste existentes sem necessidade e autorização.

Confira a implementação real em vez de presumir que todos os detalhes acima permanecem exatos após alterações futuras. `docs/DATA_MODEL.md` registra tabelas e `docs/ARCHITECTURE.md` descreve o fluxo.

## 7. O que não está implementado ou habilitado

- **Gemini e WhatsApp reais estão desligados por construção.** Existem contratos/adaptadores e utilitários de teste, não um transporte pronto. Não afirme que funcionam e não ative apenas mudando flags.
- Não existem lembretes proativos reais, agendador, cobrança, envio de mensagens externas, processamento real de imagens/áudio, relatórios completos, histórico persistido de conversas, recuperação de login/dispositivos, autenticação de produção, backup operacional ou deploy público confirmado.
- Recursos futuros devem ser apresentados claramente como planejados. Não alegar conformidade legal certificada, segurança absoluta ou disponibilidade/custo futuro de provedores.
- Integrações futuras exigem autorização do usuário, verificação de documentação e condições oficiais vigentes, análise de custos/termos, consentimento e privacidade antes de transmitir dados. Não enviar dados pessoais, de saúde ou confidenciais a camadas gratuitas do Gemini; simples pseudonimização não garante anonimização. Não guardar chaves no Git. Não criar automações não oficiais do WhatsApp.
- Privacidade, termos, retenção, contatos, backup, acesso recuperável e infraestrutura precisam de revisão antes de uso com pessoas reais. Não usar dados reais no demo atual.

## 8. Segurança e comportamento esperado

Preserve isolamento de perfis e de sessões; recuse origem indevida e proteja ações de escrita. Valide dados no servidor, use SQL parametrizado, limite payloads, não exponha dados de perfil ou tokens em URL, não crie endpoints de listagem pública. Mantenha exclusão e exportação associadas à sessão e respeite a declaração de dados sintéticos.

Antes de uma integração real, avalie requisitos de consentimento, limites, custos, HMAC de webhook, deduplicação, expiração, revogação, replay e associação segura do remetente. IA não deve fazer diagnóstico, prescrição, metas clínicas nem inventar informações; automações e memória devem ser validadas no backend. Quando for apropriado, sugira acompanhamento profissional sem prometer resultados.

Não execute scripts destrutivos, apague o SQLite do usuário, pare serviços que ele esteja usando, envie dados externos ou altere permissões fora do escopo autorizado. Verifique `git status`, branch, remoto, processos e portas antes de agir. Mantenha banco, `.env`, segredos, `.venv`, `node_modules`, builds e traces fora do Git. Testes que escrevem dados devem usar banco temporário.

## 9. Testes e fatos verificados anteriormente

- A revisão visual anterior registrou 8 testes frontend, 6 testes de navegador e build aprovados no ambiente Windows. Testes cobriram larguras 375/768/1440, acessibilidade automatizada com axe em estados definidos, prévia interativa, onboarding, persistência, edição, simulação, exportação, exclusão e teclado/reduced motion.
- A preparação posterior para Cloud adicionou um teste de atendimento da SPA/API; **26 testes backend passaram no Windows** após correção da rota inicial. O teste de navegação completo contra a nova porta Cloud foi iniciado, mas seu resultado final não ficou registrado no histórico disponível; não alegue que passou sem executar novamente.
- Auditorias de dependência foram executadas na validação inicial, sem vulnerabilidades conhecidas na ocasião; isto não comprova segurança hoje. Consulte `docs/TESTING.md` e execute apenas o que for necessário para a alteração atual. Axe não é uma auditoria humana ou certificação WCAG.
- Não houve verificação comprovada do ambiente Cloud real, preview remoto, PostgreSQL, publicação pública, Gemini real ou WhatsApp real.

Comandos usuais:

```bash
(cd backend && ../.venv/bin/python -m pytest -q)
(cd frontend && npm test && npm run build)
# Requer navegador Playwright e servidor com APP_ORIGIN correspondente:
(cd frontend && PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npm run test:e2e)
```

Confira `docs/CLOUD.md`, `README.md` e os scripts antes de executar. Registre resultados reais, correções e limitações em `docs/TESTING.md`/`docs/STATUS.md`; nunca apresente testes imaginados.

## 10. Pendências e próximos passos

Prioridade imediata: garantir acesso ao repositório privado pessoal pelo Codex Cloud, preparar ambiente, iniciar a prévia privada, verificar landing e fluxo completo com dados fictícios e fornecer ao Gabriel a URL real da prévia quando disponível. Se permissões precisarem de alteração feita pelo titular, explique o passo exato e continue o trabalho independente que for possível.

Depois, continue a implementação conforme a solicitação atual do Gabriel e a especificação integral em `docs/reference/Prompt_Nuvvi_Site.md`, sem recomeçar do zero nem chamar de pronto o que ainda é planejado. Pendências conhecidas: arquivos originais da identidade, revisão de privacidade/termos, login recuperável, armazenamento/backups e infraestrutura, integração oficial futura e recursos adicionais descritos na especificação. Respeite a ausência de serviços pagos. Se uma escolha depender de custo, dados reais, permissão externa ou informação não disponível, apresente claramente a limitação e peça somente o que for necessário.

## 11. Forma de trabalhar comigo

- Fale em português do Brasil, com clareza e objetividade. Quando eu pedir uma ação, execute-a dentro do escopo autorizado; não pare apenas em um plano.
- Preserve o projeto funcional e a identidade Nuvvi. Corrija falhas e verifique as mudanças. Seja transparente sobre o que foi testado, o que foi realmente enviado e o que ainda falta.
- Não me peça senhas, chaves ou tokens no chat. Não presuma aprovação de algo que eu não autorizei. Para a integração real e uso com dados pessoais, faça as verificações pertinentes e me informe dependências concretas.
- Mantenha a documentação atualizada para que eu possa continuar de outro computador ou outra conversa.

**Ação inicial ao usar este prompt:** inspecione o estado atual do repositório, da conexão GitHub e do Cloud; leia os arquivos citados; prepare e teste a prévia privada completa; então continue de acordo com o meu pedido mais recente.
