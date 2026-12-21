# Diário Nuvvi · 21/12/2026

## Experiência

Em /comecar, marque beber água como objetivo ou lembrar da água como dificuldade para escolher uma ocasião. Horários irregulares, dificuldade com tempo ou o objetivo de planejar a rotina abrem a escolha de quando organizar o dia. Se a condição deixar de existir, a revisão omite a pergunta e a API neutraliza o valor. Não há pontuação clínica ou recomendação de ingestão. A lógica de personalização é determinística em backend/app/domain/plan.py e agent.py.

Em /pronto, selecione um dos sete dias no fuso do perfil. Marque o hábito e ajuste as porções fictícias de água e a contagem de refeições. Cada controle grava a alteração imediatamente e permite desfazê-la com o controle inverso. O contador considera dias com o hábito concluído. Não há preenchimento automático. O primeiro registro preserva a descrição do hábito daquele dia mesmo após uma edição do perfil. Reabra o painel após a virada do dia.

A sessão expira em até 24 h. Uma semana de exemplo pode ser preenchida retroativamente. O calendário não garante acesso ao perfil por sete dias.

## Transferência entre navegadores

Use Meu perfil → Continuar em outro navegador → Gerar código de transferência. No segundo navegador, abra Meu perfil no mesmo servidor sem outro perfil ativo. Escolha Tenho um código de transferência. Trate o código como uma senha e não o envie pelo chat. Quem o usar pode editar, exportar ou excluir o perfil. É possível revogar ou substituir o código antes da troca. A troca revoga a sessão de origem no servidor e não estende o prazo original. Feche as telas que já estavam abertas no dispositivo anterior. Não há recuperação após expiração nem sincronização entre bancos.

## Implementação

- Alembic 002 acrescenta daily_entries e session_handoffs sem recriar perfis. Em instalações existentes execute a atualização pelo scripts/cloud.py ou alembic upgrade head no backend usando o mesmo DATABASE_URL. Faça backup privado antes de migrar um banco persistente. O downgrade de 002 remove os registros do diário e códigos.
- GET e PATCH /api/me/journal usam a sessão, o fuso, a versão do perfil e a revisão por data. Uma edição concorrente retorna 409. O export inclui journal e a exclusão se propaga por chave estrangeira.
- POST e DELETE /api/me/transfer emitem ou revogam um código. POST /api/transfer consome o código uma vez. Validade máxima de dez minutos, somente o hash é persistido. As escritas exigem origem e CSRF.
- A versão 2026-12-v2 dos avisos inclui o diário. Perfis anteriores mantêm acesso a exportação e exclusão. Para gravar ou transferir, devem rever e aceitar as minutas em Editar meu perfil.
- backend/app/adapters/preview.py monta formatos locais de contexto e mensagem. O contexto não inclui campos livres, identificadores ou registros de consumo. Não existe transporte de rede ou destinatário. A conversa simulada continua funcionando sem chave.
- Interface em frontend/src/features/journal, features/onboarding e pages/Complete.tsx. Testes em backend/tests/test_journal.py, frontend/e2e/journal.spec.ts e model.test.ts.

## Antes de operar fora da demonstração

Faltam contas recuperáveis, revisão jurídica e de segurança, política de retenção em execução, infraestrutura persistente com backups restauráveis e validação de custo e autorização dos provedores. O banco SQLite local continua sem criptografia. Não usar dados reais. Uma prévia suspensa não oferece disponibilidade permanente.

## Validação em 21/12/2026

31 testes de backend passaram em banco temporário. A migração 001 → 002 foi reaplicada preservando dois perfis e liberando o arquivo SQLite no Windows. Há dois avisos de depreciação no cliente de testes. Passaram 10 testes Vitest e 10 fluxos Playwright, incluindo troca entre dois contextos de navegador, aceite anterior e campos condicionais. Build e verificação da API e dos arquivos de entrada concluídos. A prévia de validação usa o mesmo processo do Cloud em loopback, porta 3342, com banco isolado. O painel não transbordou em 320, 390, 768, 1024 ou 1440 px.

[Captura desktop](screenshots/diario-1440.png) · [Captura móvel](screenshots/diario-390.png)
