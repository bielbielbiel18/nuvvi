# Nuvvi · Website redesign V3

## Direção escolhida

A primeira tela apresenta um assistente para organizar refeições, hidratação e horários, mostra um diálogo fictício e oferece entrada direta no cadastro. A alternativa “Sua rotina. Seu ritmo. Sua Nuvvi.” conecta o produto ao cotidiano. “Inteligência que nutre a vida” funciona como assinatura no rodapé. “Uma inteligência que entende você” exigiria mais explicação sobre a demonstração.

Na inspeção da [Nubem](https://nubem.ai/) em 1440 e 390 px, a chamada, a ação primária e uma conversa formam a apresentação inicial. No celular, a ação vem antes da visualização do produto. A Nuvvi usa esse ritmo com um personagem próprio, três cenários selecionáveis e um único CTA no hero móvel. A estratégia de protagonismo do mascote segue o briefing de Pierre Finance. A avaliação de clareza foi uma revisão heurística das telas. Testes com visitantes e medição de conversão permanecem em aberto.

## Explorações e refinamentos

- [A · Editorial Light](screenshots/redesign-v3/hero-A.png) prioriza tipografia e espaço livre.
- [B · Forest Contrast](screenshots/redesign-v3/hero-B.png) concentra o contraste no início e exige uma transição mais forte para o conteúdo.
- [C · Organic Product](screenshots/redesign-v3/hero-C.png) aproxima o mascote das mensagens. Escolhida pela leitura em fundo claro e pela continuidade entre personagem e resposta. As mensagens finais ficam horizontais para facilitar a leitura.

A primeira rodada revelou uma sobreposição do botão sobre os avisos. As ações voltaram ao fluxo natural e o título ganhou mais espaço entre as palavras. A segunda rodada ajustou a altura reservada à conversa, o acesso aos campos em telas estreitas, a volta do foco ao menu, o carregamento do mascote e a reserva de espaço durante a consulta de sessão. Capturas intermediárias usam os prefixos round1 e round2.

## Comparativo

| Tela | Antes | Depois |
| --- | --- | --- |
| Desktop 1440 | [6.803 px](screenshots/redesign-v3/before-home-1440.png) | [2.644 px](screenshots/redesign-v3/after-home-1440.png) |
| Celular 390 | [8.812 px](screenshots/redesign-v3/before-home-390.png) | [3.002 px](screenshots/redesign-v3/after-home-390.png) |
| Cadastro | [Entrada](screenshots/redesign-v3/before-comecar-390.png) | [Entrada](screenshots/redesign-v3/after-comecar-390.png) |
| Revisão | [Resumo](screenshots/redesign-v3/before-onboarding-375.png) | [Resumo](screenshots/redesign-v3/after-onboarding-375.png) |
| Perfil salvo | [Desktop](screenshots/redesign-v3/before-profile-1440.png) | [Desktop](screenshots/redesign-v3/after-profile-1440.png) |

Os quatro blocos principais convivem com quatro dúvidas e rodapé enxuto. O painel “Explorar um perfil de exemplo” carrega os controles anteriores sob demanda. O acesso ao perfil depende da sessão. O canal oficial de contato está indefinido, por isso a rota institucional continua disponível pelos textos legais.

## Marca

Fonte dos arquivos aplicados: assets/branding/official do ZIP First Impression. O guia The Icon confirma proporções e papéis das cores. O validador oficial strict aprovou o avatar candidato com folga de 19,5 unidades. A [comparação entre vetor e motor](screenshots/redesign-v3/svg-vs-engine.png) mostra o pé monocromático e a mudança nos olhos na renderização à direita. Optamos pelos arquivos oficiais no site e por um movimento breve do conjunto ao selecionar um cenário. O motor de avatar pode ser testado em /dev/mascot no Vite. O formulário usa o vetor compacto. A confirmação usa a arte com volume.

## Desempenho e acessibilidade

Chromium local via Playwright, build servido na porta 3341, SQLite temporário, movimento reduzido e WebGL desativado na varredura. Medições pontuais via PerformanceObserver, sem limitação artificial de rede. O JS inicial medido caiu de 355.150 para 247.939 bytes decodificados, redução de 30,2%. O bundle final principal ocupa 80,84 kB gzip. A altura total caiu 61,1% no desktop e 65,9% no celular com exemplos fechados.

| Largura | Altura final | LCP observado | CLS observado |
| --- | --- | --- | --- |
| 360 | 3040 | 292 ms | 0,018 |
| 390 | 3002 | 444 ms | 0,002 |
| 768 | 2266 | 248 ms | 0,004 |
| 1024 | 2231 | 320 ms | 0,002 |
| 1440 | 2644 | 4208 ms | 0,001 |
| 1920 | 2747 | 648 ms | 0,0005 |

O primeiro carregamento em 1440 px excedeu a meta de LCP de 2,5 s. O observador inicial do desktop não registrou uma amostra útil antes do redesign. Em 390 px, a leitura inicial foi 524 ms e CLS 0,147. O CLS da tela de perfil sem sessão em 390 px chegou a 0,226. Após reservar o espaço, a conferência no build de produção marcou 0,002. INP de campo, leitor de tela físico e teclado virtual em aparelho real continuam sem medição.

## Arquivos

- frontend/index.html, src/main.tsx, public/the-icon e src/styles/{main,the-icon,redesign}.css para identidade, layout e carregamento.
- src/pages/{Landing,Complete}.tsx, src/components/{Layout,ExtraDemo,ExperiencePreview,VitalStories}.tsx, src/components/nuvvi-avatar/{NuvviAvatar.tsx,nuvvi-mushroom.json} e src/features/onboarding/Onboarding.tsx para telas e demonstrações.
- frontend/e2e/flows.spec.ts, docs/screenshots/redesign-v3 e as capturas de regressão em docs/screenshots. Documentação de marca, status, tarefas, mudanças, roadmap e retomada em docs.

A aplicação usa dados fictícios. A vinculação de WhatsApp é simulada e o Gemini está desativado. A implementação desta fase se concentra no frontend.
## Validação

Baseline de referência no checkout anterior: 9 testes Vitest aprovados e 7 fluxos registrados na suíte anterior. Oito fluxos Playwright passaram na V3, incluindo axe na landing e na revisão, teclado, movimento reduzido, cenários de conversa, menu, âncoras, dúvidas, CTA, campos condicionais, revisão, erro 503 simulado, nova tentativa, edição, exportação e exclusão. ESLint, TypeScript, build e 9 testes Vitest aprovados. As seis larguras ficaram sem transbordamento horizontal na landing e na entrada do questionário. Conferimos também privacidade, termos, contato, perfil e playground. Escape devolveu o foco ao botão Menu no celular simulado.


## 14/12/2026 · Marca e questionário

Ajustes em Layout, ExperiencePreview, Landing, Onboarding e nas folhas marketing, redesign, main e onboarding. Os SVGs originais permanecem intactos. O formulário mantém nove etapas, consentimentos e validações. A barra indica a etapa atual.

Vitest 9/9 e Playwright 8/8 em banco isolado. A entrada, identificação e objetivos não apresentaram rolagem horizontal em 320, 390, 768, 1024 e 1440 px. Após o último ajuste de espaçamento entre checkbox e campo, o fluxo foi percorrido até a revisão em 390 e 1440 px.

[Entrada desktop](screenshots/redesign-v3/form-1440.png) · [Entrada móvel](screenshots/redesign-v3/form-390.png) · [Pergunta](screenshots/redesign-v3/identity-390.png) · [Seleção](screenshots/redesign-v3/selected-1440.png) · [Rotina](screenshots/redesign-v3/routine-390.png) · [Revisão](screenshots/redesign-v3/review-1440.png)
