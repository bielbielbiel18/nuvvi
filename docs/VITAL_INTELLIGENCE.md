# Redesign Vital Intelligence

## Experiência

A landing abre com uma composição em verde-floresta, tipografia local, um telefone inclinado com conversa fictícia e folhas vetoriais desenhadas para a Nuvvi. O primeiro botão abre o questionário. O segundo leva à explicação em quatro passos. No celular, a mensagem e os botões precedem a ilustração. O mosaico reorganiza suas seis áreas em duas colunas e a conversa demonstrativa passa para baixo do seletor de assunto.

A demonstração permite alternar entre hidratação, refeições, rotina, hábitos e preferências. O visitante também pode mudar o número de copos, alternar os perfis de exemplo e experimentar o painel de personalização existente. Os controles da landing não armazenam dados pessoais.

Nas sete etapas centrais do cadastro, cada pergunta aparece individualmente. A opção **Ver etapa completa** facilita revisar respostas em conjunto. Consentimentos e revisão final ficam agrupados. O formulário conserva as respostas durante a navegação. A gravação ocorre na confirmação final. O estado de processamento acompanha a requisição real e a tela de conclusão dá acesso ao perfil salvo e à simulação de conversa.

## Evidências visuais

| Superfície | Antes | Depois |
| --- | --- | --- |
| Landing desktop | [1440 px](screenshots/vital/antes/landing-1440.png) | [1440 px](screenshots/vital/depois/landing-1440.png) |
| Landing celular | [390 px](screenshots/vital/antes/landing-390.png) | [390 px](screenshots/vital/depois/landing-390.png) |
| Página inteira | [Desktop](screenshots/vital/antes/full-1440.png) | [Desktop](screenshots/vital/depois/full-1440.png) |
| Cadastro | [Celular](screenshots/vital/antes/comecar-390.png) | [Celular](screenshots/vital/depois/comecar-390.png) |
| Conclusão autenticada | [Perfil de teste](screenshots/vital/antes/perfil-salvo.png) | [Perfil de teste](screenshots/vital/depois/perfil-salvo.png) |

As pastas também contêm as páginas de privacidade, termos, contato e a abertura de conclusão sem sessão. A comparação evidencia a troca da composição inicial pelo telefone integrado ao fundo escuro e a nova hierarquia entre o convite ao cadastro e a navegação secundária. A primeira rodada com axe identificou baixo contraste transitório nas seções que apareciam por rolagem. A correção preserva a opacidade do texto durante o deslocamento.

## Implementação e ferramentas

| Arquivo em frontend | Responsabilidade |
| --- | --- |
| src/components/VitalScene.tsx | Telefone, folha vetorial reutilizável e reação ao ponteiro |
| src/components/VitalStories.tsx | Seis recursos e conversa de cinco assuntos |
| src/pages/Landing.tsx | Composição, navegação entre seções e transições de entrada |
| src/features/onboarding/Onboarding.tsx | Sequência de perguntas, revisão agrupada, foco e feedback ao salvar |
| src/pages/Complete.tsx | Confirmação e acesso à simulação |
| src/styles/main.css e src/styles/vital.css | Estilos responsivos, tipografia, estados e movimento reduzido |
| e2e/flows.spec.ts | Verificação dos fluxos e controles interativos |

React, TypeScript, Vite, React Router e Lucide sustentam a interface. CSS e SVG realizam os efeitos. Playwright, axe, Vitest e pytest fazem a validação. As skills frontend-design e ui-ux-pro-max orientaram composição e pesquisa de padrões. As referências de shadcn e libraries-dev foram consultadas. Os novos componentes são locais.

## Execução local

Na raiz do projeto no Windows, execute `.venv/Scripts/python.exe scripts/dev.py`. Abra http://127.0.0.1:5173 enquanto o servidor estiver ativo. Os testes de navegador usam outra origem e um banco SQLite temporário. As dimensões inspecionadas foram 360, 390, 430, 768, 1366, 1440 e 1920 px. As capturas são do Chromium. Safari/iOS e aparelhos físicos permanecem sem validação. Gemini e o envio por WhatsApp continuam desativados.

## Resultados

26 testes de backend, 8 testes unitários do frontend e 7 fluxos Playwright aprovados. Compilação e lint concluídos. A checagem de largura e erros de página passou nas sete dimensões. O teste integral cobre falha de conexão, nova tentativa, gravação, recarga, edição, vínculo simulado, exportação e exclusão do perfil fictício. O backend emitiu dois avisos de depreciação da infraestrutura de testes.
