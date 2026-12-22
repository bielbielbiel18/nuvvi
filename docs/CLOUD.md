# Continuar a Nuvvi no Codex Cloud

O repositório contém frontend, backend, migrações, testes e documentação. O computador de casa não é necessário quando o checkout estiver aberto no Cloud. Este fluxo é uma prévia privada de desenvolvimento, não uma hospedagem pública permanente.

## Configurar o ambiente

1. Conecte a conta GitHub pessoal e dê ao Codex acesso ao repositório Nuvvi.
2. Escolha esse repositório ao configurar um ambiente Cloud. Use Python 3.10+ e Node.js 24, com acesso aos registros de pacotes durante a instalação.
3. No setup, execute `python3 scripts/setup.py` a partir da raiz do checkout. Esse comando instala os locks, compila o frontend e aplica as migrações; pode ser executado novamente sem apagar o banco.
4. Configure uma prévia HTTP privada na porta **3000**. Obtenha a URL exata nos detalhes do ambiente.
5. Inicie no terminal do Cloud, substituindo a URL abaixo pela prévia real:

```bash
.venv/bin/python scripts/cloud.py --origin https://URL-EXATA-DA-PREVIA
```

Não use a URL de localhost do computador de casa. O comando serve o build React e `/api` na mesma porta, usa cookies Secure quando a origem é HTTPS e mantém a checagem de origem/CSRF. A porta 8000 não é usada, pois pode estar reservada pelo Cloud.

## Retomar amanhã

Abra o Codex com a mesma conta, selecione Cloud e o repositório Nuvvi. Peça:

> Continue a Nuvvi. Leia AGENTS.md, docs/STATUS.md e docs/CLOUD.md. Verifique o checkout e o ambiente antes de alterar. Inicie a prévia privada e continue o desenvolvimento mantendo a identidade visual e o modo demonstração.

Após alterar o frontend, execute `(cd frontend && npm run build)` e recarregue a prévia. Para alterações no backend, reinicie `scripts/cloud.py`. Faça commit e push das mudanças para encontrá-las em outro ambiente ou computador.

O SQLite é criado no ambiente, não enviado ao GitHub. Um novo checkout começa com banco próprio; a sessão e os perfis fictícios do computador local não são transferidos. A persistência do arquivo entre reinícios depende do armazenamento do ambiente; o Git é a fonte durável do código, não dos perfis. Exporte um perfil sintético pela interface se precisar preservar uma demonstração.

## Testes

```bash
(cd backend && ../.venv/bin/python -m pytest -q)
(cd frontend && npm test && npm run build)
# Com a prévia rodando, use a URL interna e a mesma origem para os E2E:
# Para esse teste específico, inicie cloud.py com --origin http://127.0.0.1:3000.
(cd frontend && PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npm run test:e2e)
```

Chromium precisa estar instalado para os E2E (`npx playwright install chromium` na pasta frontend). O teste interno deve usar a mesma origem configurada no servidor. Depois retorne à origem HTTPS para acesso pela prévia.

Nenhum serviço pago adicional, integração real, agendamento ou publicação pública é habilitado por estes scripts. O acesso e os limites do Codex Cloud são os da sua conta.

## 21/12/2026 · Diário e continuidade

Após iniciar o servidor com a migração 002, execute `python3 scripts/check_preview.py --port 3000` dentro do ambiente. A verificação é interna e não autentica no portal público de entrada. Consulte [DIARIO.md](DIARIO.md).

## 21/12/2026 · Integrações de teste

Para esta versão reinstale o lock do backend antes de migrar para 003. Mantenha o portal privado e as quatro flags de provedores desativadas. O portal não deve ser usado como callback público da Meta.
