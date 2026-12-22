# Nuvvi — Nutrição, Vida e Vitalidade

Primeiro sprint funcional: landing page, onboarding progressivo, perfis individuais em SQLite, revisão/edição, personalização determinística e conversa de demonstração. **Use apenas dados fictícios.** Gemini e WhatsApp são opcionais para testes privados e vêm desativados. Consulte [Integrações](docs/INTEGRATIONS.md). Não há agendamento, cobrança, n8n ou IA local ativos.

## Diário e continuidade

A demonstração inclui perguntas condicionais, plano diário por regras, registros de água, refeições e hábitos em /pronto, além de transferência opcional da sessão entre navegadores no mesmo servidor. Leia [Diário Nuvvi](docs/DIARIO.md) antes de migrar um ambiente existente.

## Executar neste computador

As dependências já foram instaladas e as migrações executadas durante a implementação. Na raiz do projeto:

```powershell
.\scripts\dev.ps1
```

Abra **http://127.0.0.1:5173**. API: http://127.0.0.1:8000/api/health. O comando mantém os dois processos em execução; Ctrl+C encerra apenas esses processos. Ele verifica as portas e não encerra instâncias preexistentes. Não precisa de Docker, cartão, credenciais ou serviços externos. O endereço `127.0.0.1` deve ser usado de forma consistente: `localhost` é outra origem.

## Instalação reproduzível — Windows PowerShell

Requisitos: Python 3.10 ou superior (validado em 3.10.11), Node 22.12+ (validado em 24.14.0), npm e internet para baixar dependências. A execução da aplicação não depende de fontes ou APIs remotas.

```powershell
python -m venv .venv
.\.venv\Scripts\python -m pip install -r backend\requirements.lock
Set-Location frontend
npm ci
Set-Location ..\backend
..\.venv\Scripts\python -m alembic upgrade head
Set-Location ..
.\scripts\dev.ps1
```

Se a política local bloquear scripts PowerShell, execute diretamente `.\.venv\Scripts\python scripts\dev.py`, sem alterar a política do sistema.

## Instalação — Linux/Bash

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.lock
cd frontend
npm ci
cd ../backend
../.venv/bin/python -m alembic upgrade head
cd ..
bash scripts/dev.sh
```

Os comandos Linux foram documentados, mas não executados neste ambiente Windows. Para operar os servidores separadamente, rode `python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log` dentro de `backend`, usando o Python do virtualenv, e `npm run dev` dentro de `frontend`.

## O que funciona

- Landing editorial responsiva com marca preservada, fontes locais, menu mobile, FAQ e status explícito dos recursos futuros.
- Nove etapas: elegibilidade/consentimento, apresentação, objetivos, rotina, hábitos, preferências, atividade, comunicação e revisão.
- Campos condicionais, validação, voltar, editar categoria, confirmação final e recuperação de falha sem duplicar cadastro.
- Cadastro SQLite transacional; configurações por regras versionadas; perfis isolados pela sessão, sem identificador de usuário como autorização.
- Edição com controle de versão, exportação JSON e exclusão em cascata com revogação da sessão.
- Código de vinculação fictício com 256 bits aleatórios, somente hash no banco, prazo de dez minutos, revogação e consumo atômico único. Conversa por três temas, com tom e tamanho variáveis; sem texto livre ou persistência de conversa.
- Sessão HttpOnly/SameSite, CSRF, origem restrita, limite de payload, rate limit local, erros sem respostas pessoais, nenhuma listagem pública.
- Migração Alembic, fixtures sintéticas idempotentes e comando de retenção com simulação por padrão.

## Estrutura

```text
frontend/
  public/brand/         imagens originais extraídas do manual
  src/components/      navegação, campos acessíveis
  src/pages/           landing, conclusão, minutas e contato
  src/features/onboarding/  etapas, validação e revisão
  src/styles/          tokens e estilos responsivos
  e2e/                 testes Playwright e axe
backend/
  app/api/             aplicação HTTP e endpoints
  app/domain/          schemas e personalização determinística
  app/db/              engine, tabelas e integridade referencial
  app/security/        sessão, hash e autorização
  app/adapters/        contratos bloqueados Gemini/WhatsApp, HMAC
  app/services/        retenção local
  app/fixtures.py      duas pessoas inteiramente fictícias
  app/cli.py           seed e retenção
  migrations/          revisão 001
  tests/               comportamento, segurança e operações
docs/
  ARCHITECTURE.md, DATA_MODEL.md, PRIVACY.md
  INTEGRATIONS.md, DECISIONS.md, STATUS.md, TESTING.md
  screenshots/         capturas reais dos testes
scripts/               execução local e lock de dependências Python
```

## Testes e build

PowerShell, a partir da raiz:

```powershell
Set-Location backend
..\.venv\Scripts\python -m pytest -q
Set-Location ..\frontend
npm test
npm run build
npm audit
# Com os dois servidores iniciados em outro terminal:
npx playwright install chromium
npm run test:e2e
```

No Linux, troque `..\.venv\Scripts\python` por `../.venv/bin/python`. Playwright pode precisar de `npx playwright install --with-deps chromium`. Se já existir Chromium compatível, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE` com o caminho do executável para reutilizá-lo. Não configure um caminho específico deste computador em código.

O build fica em `frontend/dist`. Ele precisa de servidor com fallback SPA e proxy `/api` para FastAPI; não basta abrir `index.html` diretamente. O servidor Vite é somente desenvolvimento. Publicação pública/HTTPS não foi realizada.

## Banco, seeds e reset

O banco padrão fica em `backend/nuvvi.db`, ignorado pelo Git. Não contém conversas ou dados clínicos. Seeds não criam sessões públicas e não sobrescrevem perfis existentes:

```powershell
Set-Location backend
..\.venv\Scripts\python -m app.cli seed
..\.venv\Scripts\python -m app.cli retention
# Somente após revisar a contagem e decidir excluir os fictícios vencidos:
..\.venv\Scripts\python -m app.cli retention --apply
```

Retenção: perfis sem atualização há mais de sete dias. O agendamento automático fica para operação futura; sem executar o comando, os registros permanecem. Para resetar seu perfil, prefira **Excluir perfil** na interface. Para um banco de desenvolvimento totalmente novo, encerre os servidores, confirme que o arquivo é o banco local de teste, mova `backend/nuvvi.db` e os arquivos `-wal`/`-shm` se existirem para uma pasta de backup privada e rode `alembic upgrade head`. Nenhum script apaga automaticamente seu banco. Backups continuam sujeitos à sua própria política de descarte.

## Configuração e limites

`.env.example` documenta as variáveis, mas **não é carregado automaticamente**. Exporte variáveis no ambiente antes de executar. `APP_ORIGIN` deve corresponder à origem exata do frontend; `DATABASE_URL` seleciona o banco. Use `COOKIE_SECURE=true` somente em HTTPS; em HTTP local o cookie Secure impediria a sessão. A aplicação deve permanecer ligada a loopback neste sprint.

A sessão dura 24 horas e funciona como credencial de acesso ao perfil. Não há login, recuperação entre dispositivos, cadastro de telefone ou fluxo clínico. O arquivo SQLite não está criptografado. Restrinja o acesso ao diretório pelo sistema operacional. Rate limit é em memória por processo; não é uma solução distribuída. As minutas não foram validadas juridicamente. Infraestrutura, internet, energia e operação têm custos indiretos. Não existe promessa de API/WhatsApp gratuitos em produção.

As flags de integrações são reservadas, com bloqueio adicional no código: mudar uma variável não habilita chamadas reais. A implementação de transporte depende de revisão de termos, dados e custos. Leia [INTEGRATIONS](docs/INTEGRATIONS.md).

## Codex Cloud

Para continuar em outro computador, use o checkout no Codex Cloud e siga [CLOUD.md](docs/CLOUD.md). `scripts/setup.py` prepara as dependências e `scripts/cloud.py` serve frontend e API juntos na porta 3000, preservando a validação de origem e cookies HTTPS.

## Marca e pendências

A revisão estética baseada na referência AbacatePay está documentada em [DESIGN](docs/DESIGN.md): landing, prévia interativa, navegação e acabamento dos formulários, preservando a marca Nuvvi.

O prompt e todas as seis páginas do manual foram lidos. Apenas o PDF e o Markdown estavam disponíveis; os arquivos SVG originais, favicon dedicado e `05_Interface` não foram recebidos. Os PNGs do logotipo foram extraídos diretamente do PDF com sua transparência, sem redesenho. Os tokens foram transcritos do manual, e as fontes abertas Inter/Plus Jakarta Sans são servidas localmente via pacotes Fontsource. A variante 3D do post não foi adotada.

Próximos passos: receber os SVGs/tokens originais, confirmar a variante de marca antes de publicação, revisar privacidade e canal de atendimento, implementar autenticação recuperável e definir infraestrutura de produção; depois revisar e implementar o transporte oficial das integrações. Veja [STATUS](docs/STATUS.md) e [DECISIONS](docs/DECISIONS.md).
