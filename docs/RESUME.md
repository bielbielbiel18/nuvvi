# Retomada atual · Integrações · 21/12/2026

Priorize a versão atual de master com a migração 003. Instale as dependências de backend/requirements.lock. Leia docs/INTEGRATIONS.md e docs/DIARIO.md. O portal privado do Cloud depende da sessão e precisa rodar a mesma revisão do GitHub. Mantenha dados fictícios e o banco existente ao atualizar. A instalação em ambiente novo segue abaixo.

## Base V3 · 14/12/2026

No Codex Cloud, abra o repositório pessoal `bielbielbiel18/nuvvi`, branch `master`. Se estiver no ambiente padrão sem checkout, clone https://github.com/bielbielbiel18/nuvvi.git e entre na pasta nuvvi. Confira a revisão com `git log -1 --oneline`. Leia AGENTS.md, docs/STATUS.md e docs/CLOUD.md. Execute `python3 scripts/setup.py` na raiz. Confira a porta 3000, obtenha a origem HTTPS privada do ambiente e inicie `.venv/bin/python scripts/cloud.py --origin <origem>`. Verifique /api/health, / e /comecar antes de compartilhar a prévia. Use apenas perfis fictícios. Não publique o banco nem credenciais.

O histórico abaixo registra etapas anteriores. A versão atual já inclui o alinhamento da marca e a revisão visual do formulário.

# Retomada do mascote

Leia AGENTS.md, STATUS.md, TASKS.md e MASCOT.md. Confira git status --short. O frontend usa npm e o servidor local usa scripts/dev.py. Não sobrescreva o banco. Confira resultados em tmp/mascot-e2e.log e as capturas em docs/screenshots/mascot. O ambiente não informou horário de renovação de cota.

O cadastro integral passou na execução tmp/mascot-onboard5.log. A verificação final da suíte está em tmp/mascot-release.log. A revisão do backend simulado aguarda a resposta 503 antes de verificar a mensagem. O mascote do cadastro reutiliza a instância para working durante o salvamento.

Suíte final aprovada. Próxima ação dependente de insumo: comparar a silhueta com a imagem de referência quando fornecida. Evidências consolidadas em docs/MASCOT.md.

## Retomada vigente · The Icon V3 · 14/12/2026

O kit recebido resolve a pendência de referência visual do mascote. Leia WEBSITE_REDESIGN_V3.md. Confira o diff local e as portas antes de iniciar scripts/dev.py. A prévia de desenvolvimento desta sessão usa SQLite isolado em tmp/v3preview.db. A suíte na porta 3341 usa tmp/v3qa.db. Próxima verificação sugerida: medir LCP a frio em hardware representativo e testar com teclado virtual. A publicação depende de autorização.

## 14/12/2026 · Marca e questionário

Use /comecar para conferir o fluxo atualizado. As capturas form-1440.png e form-390.png em docs/screenshots/redesign-v3 substituem as anteriores como referência de entrada. Próxima verificação em aparelho físico com teclado virtual. Sem publicação.

## 21/12/2026 · Diário e continuidade

Confira git status e a revisão antes de sincronizar. Leia docs/DIARIO.md. Preserve o DATABASE_URL da instância. A prévia precisa do build atual e da migração 002. Teste com python3 scripts/check_preview.py --port 3000 dentro do Cloud. Confira o portal autenticado à parte.

## 21/12/2026 · Integrações de teste

Comece pela revisão atual de master com migração 003. Leia [Integrações](INTEGRATIONS.md). Verifique scripts/check_integrations.py sem imprimir credenciais. Preserve os dados do diário e a prévia privada. Próxima ação externa depende de confirmação das contas e acesso ao webhook.
