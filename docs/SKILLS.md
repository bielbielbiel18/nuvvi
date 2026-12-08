# Skills de UI/UX da Nuvvi

Auditoria local de 30/11/2026. O Codex app-server respondeu a `skills/list` com recarga para a raiz deste checkout. As quatro entradas abaixo estavam habilitadas em escopo `repo`, sem erros de descoberta. As instruções de marca, privacidade e orçamento em AGENTS.md prevalecem durante o uso.

| Nome reconhecido | Distribuição e revisão instalada | Uso e inspeção |
|---|---|---|
| frontend-design | [Anthropic, e4bb5d9](https://github.com/anthropics/skills/tree/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design), Apache-2.0 | Direção visual e crítica de composição. Pacote de texto com licença. |
| shadcn | [shadcn/ui, c1ead5c](https://github.com/shadcn-ui/ui/tree/c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7/skills/shadcn), MIT | Componentes funcionais, composição e registros. O script showcase-coverage lê diretórios indicados e compara imports. Exemplos TSX e manifesto do agente são referências. Use o CLI fixado em frontend. |
| libraries-dev | [Libraries.dev, 4eb9191](https://github.com/Jakubantalik/Libraries.dev/tree/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/skills/libraries-dev), MIT | Efeitos gratuitos pontuais. Documentação e referências. O material também descreve modelos locais e Studio Pro, fora do escopo autorizado. |
| ui-ux-pro-max | [Next Level Builder, 8dcc92c](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/8dcc92c1970fa40d204dcdcce42bda9862371501), MIT, CLI 2.5.0 | Pesquisa offline de padrões de interação, formulários, tipografia e acessibilidade. Consulta Python “focus visible” retornou o registro de foco de teclado. |

As três primeiras foram instaladas pelo instalador oficial do Codex com SHA e destino `.agents/skills`. Para UI/UX Pro Max, o CLI foi compilado da revisão indicada com dependências em área temporária e executado com `init --ai codex --offline`. Foi copiado somente o diretório principal gerado. As referências quick-reference e pro-rules, citadas pelo manifesto mas ausentes nessa saída do CLI, foram recuperadas da mesma revisão. Foram examinados os manifestos, inventários, caminhos do instalador, imports e operações de processo/arquivos. A validação cobre esta revisão e a consulta exercitada. Quando usar a pesquisa, evite persistência de saídas sobre o design system existente.

### Skills já presentes no perfil deste computador

O Codex também confirmou as três skills Vercel habilitadas em escopo de usuário. O repositório upstream consultado foi [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills). Essa é a revisão consultada, não uma atribuição de versão às cópias antigas. Em outro computador, consulte o inventário antes de instalar qualquer uma.

| Skill | Momento de uso |
|---|---|
| vercel-react-best-practices | Revisar renders, imports, carregamento e custo do JavaScript React. Selecionar as regras aplicáveis ao Vite. |
| vercel-composition-patterns | Definir APIs de componentes reutilizados e reduzir combinações de props. |
| web-design-guidelines | Revisar semântica, teclado, foco, feedback e uso da interface. |
| accessibility, webapp-testing, e2e-testing-patterns | Revisão de acessibilidade, inspeção visual e reprodução de fluxos com Chromium, Playwright e axe existentes. |
| performance, core-web-vitals, web-quality-audit | Medir regressões e priorizar melhorias antes de introduzir efeitos pesados. |

Os catálogos [Snyk](https://snyk.io/pt-BR/articles/top-claude-skills-ui-ux-engineers/), [AI Templates](https://www.aitmpl.com/) e Skill Issue foram consultados. A sugestão React da Vercel já estava presente. [Bencium](https://github.com/bencium/bencium-claude-code-design-skill) tem licença MIT indicada no repositório atual e sobreposição com frontend-design e UI/UX Pro Max. [AccessLint](https://github.com/accesslint/claude-marketplace) é distribuído via marketplace Claude, sem licença identificada na raiz pela API consultada. A cobertura atual de teclado, inspeção visual e axe atende à preparação desta fase. Nenhum hook de terceiros ou MCP desses catálogos foi instalado.
