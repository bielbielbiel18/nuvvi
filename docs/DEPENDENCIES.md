# Ambiente de frontend · 30/11/2026

Raiz identificada por Git como Nuvvi - Nutrição. O pacote npm e seu único lockfile de aplicação ficam em frontend. Windows, Node.js 24.14.0, npm 11.9.0, Git 2.53.0.windows.2 e Python 3.10.11. A instalação reproduzível do frontend usa `npm ci` em frontend. O instalador temporário de skills não é dependência do site.

| Dependência direta | Versão exata | Grupo |
|---|---|---|
| @fontsource/inter | 5.2.8 | Aplicação |
| @fontsource/plus-jakarta-sans | 5.2.8 | Aplicação |
| class-variance-authority | 0.7.1 | Aplicação |
| clsx | 2.1.1 | Aplicação |
| lucide-react | 1.84.0 | Aplicação |
| motion | 14.14.0 | Aplicação |
| react | 19.2.0 | Aplicação |
| react-dom | 19.2.0 | Aplicação |
| react-hook-form | 7.92.0 | Aplicação |
| react-router-dom | 7.18.7 | Aplicação |
| tailwind-merge | 3.7.1 | Aplicação |
| zod | 4.6.7 | Aplicação |
| @axe-core/playwright | 4.11.0 | Desenvolvimento |
| @eslint/js | 10.0.1 | Desenvolvimento |
| @playwright/test | 1.56.1 | Desenvolvimento |
| @tailwindcss/vite | 4.3.5 | Desenvolvimento |
| @testing-library/jest-dom | 6.9.1 | Desenvolvimento |
| @testing-library/react | 16.3.0 | Desenvolvimento |
| @types/node | 24.19.4 | Desenvolvimento |
| @types/react | 19.2.5 | Desenvolvimento |
| @types/react-dom | 19.2.3 | Desenvolvimento |
| @vitejs/plugin-react | 5.1.1 | Desenvolvimento |
| eslint | 10.16.0 | Desenvolvimento |
| jsdom | 27.2.0 | Desenvolvimento |
| prettier | 3.10.1 | Desenvolvimento |
| shadcn | 4.23.1 | Desenvolvimento |
| tailwindcss | 4.3.5 | Desenvolvimento |
| typescript | 5.9.3 | Desenvolvimento |
| typescript-eslint | 8.74.0 | Desenvolvimento |
| vite | 7.3.8 | Desenvolvimento |
| vitest | 4.1.12 | Desenvolvimento |

### Uso

Em frontend, use `npm run ui -- info --json` para conferir a configuração shadcn. O projeto expõe o alias @ tanto no TypeScript quanto no Vite. O utilitário cn combina clsx e tailwind-merge. Tailwind usa o plugin oficial Vite. O CLI aponta explicitamente para src/styles/utilities.css. O preset new-york usa Radix como base para futuras instalações sob demanda. Motion importa de motion/react, Lucide de lucide-react, formulários de react-hook-form e schemas de zod. A adoção nos componentes ocorrerá na próxima fase.

### Verificações

- Build de produção com TypeScript e Vite aprovado. Árvore de dependências completa validada por npm ls --all. npm audit informou zero vulnerabilidades conhecidas na consulta.
- Vitest: 8 aprovados. pytest: 26 aprovados, com dois avisos de depreciação nas dependências de teste.
- Playwright: 6 aprovados em Chromium no Windows, contra o build de produção servido na porta local 3328 com SQLite temporário. Inclui axe nos estados cobertos, teclado, movimento reduzido, três larguras e fluxo de perfil.
- ESLint: configuração flat com regras recomendadas JS/TypeScript. O inventário inicial encontrou dois usos legados de any, em src/api.ts e src/pages/Complete.tsx. eslint-suppressions.json registra uma ocorrência por arquivo. A regra continua ativa para novas ocorrências. Remover a exceção ao tipar esses contratos em uma fase de código.
- Prettier: configuração local, formatação conferida por npm run format:check. Os scripts npm run lint, npm test e npm run build são executados em frontend.
- Skills: quatro manifestos reconhecidos pelo processo de descoberta do Codex no checkout. A verificação deste ambiente não executou Safari, dispositivo físico ou o Codex Cloud.

A instalação utilizou ferramentas gratuitas e não adicionou conta, API paga ou componente de catálogo às telas.
