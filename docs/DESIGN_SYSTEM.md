# Design system para implementação

O manual de marca em docs/reference e o histórico em DESIGN.md orientam a composição. A fonte técnica dos valores é frontend/src/styles/tokens.css. O arquivo utilities.css expõe os papéis semânticos a Tailwind 4, carregando tema e utilitários sem Preflight para preservar o CSS existente.

| Token | Valor | Uso |
|---|---|---|
| forest | #123D32 | Botões primários com texto branco, títulos e foco |
| emerald | #19B87A | Acentos com texto grafite |
| lime | #C5F36B | Seleção, energia e chamadas com texto escuro |
| natural | #F7FAF5 | Fundo principal |
| graphite | #142420 | Texto |
| apricot | #FF9B54 | Acento pontual |
| muted, line, error | #52665E, #D9E3D7, #A12626 | Texto secundário, divisórias, validação |

Plus Jakarta Sans dá hierarquia aos títulos. Inter sustenta rótulos, mensagens e leitura contínua. Ambas são servidas localmente. Usar as assinaturas oficiais de frontend/public/the-icon com proporções e transparência originais.

Landing com largura máxima próxima de 1200px e formulário com coluna de leitura de 560–680px. No celular, uma coluna e controles com alvos de pelo menos 44px. Usar escala de espaços consistente, bordas finas, raios em torno de 16–24px e sombras discretas. O conteúdo e a decisão principal devem continuar reconhecíveis na menor largura. Profundidade e formas orgânicas 3D pertencem principalmente ao marketing.

Na próxima implementação, usar Motion para comunicar mudança de etapa ou estado. Manter rascunho, progresso e foco coerentes durante a transição. Feedback de processamento deve acompanhar uma operação real. Movimento reduzido deve permitir o mesmo fluxo. Validar a 375, 768 e 1440px, com teclado, foco visível, erros associados aos campos e contraste adequado. Para estados e avisos, combinar texto com forma ou ícone.

Hero, demonstração e onboarding seguem a marca Nuvvi. Integração externa e futuro painel administrativo continuam sujeitos ao escopo correspondente. Novos componentes precisam de autorização para a fase visual.

## The Icon · V3

O pacote oficial fornece the-icon.css e os arquivos de frontend/public/the-icon. A camada redesign.css contém as regras de composição, ritmo e estados. As larguras de transição são 1050, 900 e 760 px. O hero usa uma coluna abaixo de 761 px. Os títulos usam Plus Jakarta Sans e a assinatura vem do vetor oficial. A variação escura do esmeralda no título dá contraste ao texto. A seleção é indicada por contorno e aria-pressed. As mensagens avançam apenas ao trocar de tema. A preferência por movimento reduzido remove a transição e a espera de digitação.
