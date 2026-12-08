# Mascote Nuvvi

O cogumelo usa a geometria fornecida no briefing. O diretório do anexo continha somente o texto. O chapéu e o corpo bicolores são reproduzidos nos arquivos estáticos. O motor animado recebe uma silhueta esmeralda e olhos verde-floresta. A marca institucional continua independente.

## Implementação

- Motor MIT open-bot-avatar 0.5.2, instalado via npm e registrado no lockfile. O React monta a instância DOM, atualiza as opções e chama destroy ao desmontar ou sair da área visível. Materiais adicionais usam importação dinâmica. A animação ocorre no navegador.
- A fonte é [nuvvi-mushroom.json](../frontend/src/components/nuvvi-avatar/nuvvi-mushroom.json). A skill está em [.agents/skills/generate-avatar](../.agents/skills/generate-avatar). Execute no checkout oficial, com Node 24, `node packages/core/scripts/avatar-validate.ts CAMINHO_DO_JSON --strict`. Resultado medido: x 9,9–90,1, y 10–90, área 4248 e folga dos olhos 16,6.
- [NuvviAvatar](../frontend/src/components/nuvvi-avatar/NuvviAvatar.tsx) expõe material, tamanho, profundidade, estado, humor, cor do corpo e dos olhos, cursor, olhar fixo, pose estática, movimento reduzido, classe e nome acessível. Use label vazio para uma instância decorativa. A imagem bicolor aparece enquanto o motor é carregado.
- Landing usa Glass, cadastro solicita Fluffy e conclusão usa Flat em done/happy. O guia do formulário alterna waiting, thinking, working e blocked segundo o carregamento e a validação existentes. A conclusão depende de um perfil carregado pela API. Para um futuro assistente, a camada de mensagens pode fornecer o estado como prop.
- O estúdio em /dev/mascot reúne os seis estados e controles de material, expressão, tamanho, cor, profundidade, cursor, movimento, pose e fundo. Vite exclui a rota no build de produção.
- [Kit gráfico](../frontend/public/mascot) contém SVG mono, bicolor, fundos claro e escuro, PNG transparente em 32, 64, 256, 512 e 1024 px e o quadrado de WhatsApp em 640 px.
- [Evidências](screenshots/mascot) incluem Flat, Glass, Fluffy, landing e onboarding. Glass tem aparência mais translúcida. Fluffy tem maior contraste de volume e Flat mantém a leitura da silhueta em ícones pequenos. WebGL2 e o dispositivo influenciam o material exibido.
- A integração altera Landing.tsx, Onboarding.tsx, Complete.tsx, main.tsx, vite.config.ts e os estilos vital.css e marketing.css. O estúdio está em pages/Mascot.tsx. O teste local de ciclo de vida está ao lado do componente.

O checkout do validador usado foi e10afe49d46da8ffcc6545f5d6e8ba1de4ea8c5d. O build validou os tipos. O teste em React StrictMode verificou atualização de humor e estado e descarte da instância.

Verificado em Chromium sem WebGL2, com movimento reduzido, em 390 px. O motor exibiu Flat e a rota do estúdio retornou 404 na origem de produção. Conferidas dimensões e transparência dos cinco PNGs. O fluxo de erro e nova tentativa usa a mesma instância do mascote durante a requisição.

Resultado final: 9 testes Vitest e 7 fluxos Playwright aprovados, lint e build com TypeScript concluídos. O primeiro teste de acessibilidade mobile levou cerca de um minuto nesta máquina. O tempo de teste inclui axe e captura da página inteira.
