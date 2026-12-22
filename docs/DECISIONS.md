# Decisões de implementação

1. **Primeiro sprint local.** O pedido e o ultra prompt priorizam FastAPI/SQLite local. Não registrar Site hospedado, publicar frontend isolado ou substituir Python/SQLite por backend remoto. O fluxo inteiro roda sem SaaS e sem serviço pago.
2. **Marca existente preservada.** O manual de seis páginas distingue conceito anterior e variante de post 3D. Usamos o conceito anterior. O PDF incorpora imagens raster com transparência; extração não é vetor original. Os PNGs foram recompostos apenas com as máscaras originais do PDF, sem redesenho. SVGs, favicon dedicado e pasta 05_Interface permanecem pendentes.
3. **Tokens transcritos.** Paleta exata do manual: #123D32, #19B87A, #C5F36B, #F7FAF5, #142420, #FF9B54. Cores auxiliares neutras e erro são próprias da UI. Títulos Plus Jakarta Sans e interface Inter, empacotadas localmente. Licenças abertas acompanham os pacotes Fontsource; [Inter](https://github.com/rsms/inter) e [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) são os projetos de origem.
4. **Ilustração honesta.** O hero contém uma prévia interativa HTML/CSS de perfil e conversa fictícios, identificada como demonstração; não usa print de WhatsApp real nem inventa funcionalidades disponíveis. Foco e tom são interações locais por regras.
5. **Nove etapas aplicáveis.** Todos os usuários passam pelas mesmas categorias; campos internos aparecem conforme cozinha, atividade e lembretes. O progresso usa oito transições até revisão, sem contar campos ocultos como etapas. O questionário não pede dados clínicos ou telefone.
6. **Água em ml.** Entrada opcional, com conversão explicada (1 L = 1.000 ml) e vazio como “não sei”. Não é recomendação ou meta de hidratação. Faixa técnica 0–10.000 evita payloads impróprios, não define consumo seguro.
7. **Sessão sem senha.** Adequada ao demo local com dados fictícios; sem recuperação/dispositivos múltiplos. Perda da sessão não deve abrir acesso por ID. Login recuperável é requisito de produção.
8. **Chat guiado por temas.** Demonstra tom e tamanho de mensagens sem capturar texto livre potencialmente sensível. Conversa fica na memória da página e não é exportada como dado persistido.
9. **Adaptadores bloqueados.** Transporte externo não implementado neste sprint, em vez de flags suficientes para habilitar rede sem revisão. HMAC é utilitário testado, não promessa de webhook pronto para produção.
10. **Dependências corrigidas antes da entrega.** As primeiras versões instaladas acusaram vulnerabilidades. Atualizamos Vite, Vitest, React Router, FastAPI, Starlette e pytest para versões compatíveis testadas, fixadas nos manifests/locks. Auditoria não equivale a garantia de ausência de vulnerabilidades futuras.
11. **Portabilidade de banco.** SQLAlchemy Core, JSON portátil e migração snapshot independente dos modelos. SQLite é o banco validado. Não declarar suporte PostgreSQL testado antes de executar migrações/testes nessa infraestrutura.
12. **Retenção manual explícita.** Comando dry-run por padrão; nenhuma tarefa permanente do sistema instalada. Worker/agendamento futuro deve respeitar fuso e opt-in e não supor gratuidade de notificações.
13. **Referência estética solicitada.** A revisão visual adota princípios de composição da AbacatePay, mantendo integralmente a identidade Nuvvi. Detalhes, componentes e limites em DESIGN.md. Não há incorporação de ativos ou alegações comerciais da referência.

## 21/12/2026 · Integrações de teste

A decisão 9 foi atualizada. Há transportes opcionais em ambiente privado de teste. O modo padrão continua sem rede. O Gemini escolhe uma ação de catálogo e a Meta só recebe respostas de teste a mensagens recentes.
