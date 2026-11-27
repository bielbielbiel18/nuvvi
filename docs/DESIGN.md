# Direção visual — 25/11/2026

A revisão solicitada usa [AbacatePay](https://www.abacatepay.com/) como referência de composição: navegação em cápsula, títulos amplos, espaço em branco, demonstração do produto em destaque, cartões arredondados, seções alternadas de texto e interface, FAQ em acordeão e rodapé escuro. A página de referência foi consultada e inspecionada no navegador.

## Identidade Nuvvi

Logotipos extraídos do manual, paleta Nuvvi e fontes locais Inter/Plus Jakarta Sans foram mantidos. As ilustrações de interface e ícones são composições próprias em HTML, CSS e SVG. Não foram incorporados logotipos, imagens, textos comerciais ou métricas da referência.

## Implementação

- Landing recomposta com menu em cápsula, título central, prévia ampla do produto, três etapas de uso, personalização da conversa, recursos com disponibilidade explícita, privacidade, chamada escura, FAQ e chamada final.
- `ExperiencePreview` permite trocar organização, hidratação e constância; o painel de conversa usa o foco escolhido. O seletor de tom muda a resposta ilustrativa. Ambos usam dados fictícios e estado local, sem gravar um perfil ou chamar serviços externos.
- Navegação mobile fecha com Escape e ao selecionar um destino. Formulário, revisão, conclusão e páginas institucionais compartilham o novo acabamento, mantendo o fluxo de nove etapas e a persistência existente.
- Animações de entrada são discretas e executadas quando a seção aparece. O conteúdo permanece visível sem a animação; a preferência de movimento reduzido é respeitada.
- CSS organizado em tokens, fundação, marketing, aplicação e adaptações responsivas. Nenhuma biblioteca adicional foi instalada no projeto.

## Verificação

Capturas e testes reproduzíveis estão descritos em [TESTING.md](TESTING.md). A prévia local é acessada por `http://127.0.0.1:5173/`; os dois serviços precisam estar em execução. Esta revisão não publica o site na internet e não ativa Gemini ou WhatsApp.
