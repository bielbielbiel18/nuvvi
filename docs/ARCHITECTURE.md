# Arquitetura — sprint 1

React 19 + TypeScript + Vite; FastAPI + Pydantic; SQLAlchemy Core + Alembic; SQLite local. O código não depende de serviço pago, IA local ou n8n.

```mermaid
flowchart LR
  A[Landing] --> B[Onboarding em memória]
  B --> C[Revisão e confirmação]
  C --> D[FastAPI: sessão + CSRF + validação]
  D --> E[(SQLite)]
  D --> F[Configuração por regras]
  E --> G[Perfil privado: editar/exportar/excluir]
  F --> H[Conversa sintética]
  D -. bloqueado .-> I[Adaptadores Gemini e WhatsApp]
```

O frontend usa proxy `/api` na mesma origem. Não há CORS permissivo. Nenhum dado do questionário é escrito em armazenamento do navegador. Rotas privadas são carregadas sob demanda e marcadas noindex; robots.txt também as exclui. Sessão técnica pode existir antes do consentimento, mas sem usuário ou respostas. O cadastro de perfil só é possível com aceite explícito, confirmação 18+ e declaração sintética.

Cada conexão SQLite habilita foreign keys e WAL. Criação de usuário, perfil, configuração, consentimentos, evento idempotente e associação à sessão ocorre em uma transação. O vínculo da sessão usa atualização condicional para impedir dois cadastros concorrentes. A revisão de perfil usa `If-Match` para evitar sobrescrever versões novas. Operações usam parâmetros SQLAlchemy, sem concatenação de consultas.

Tokens de sessão e ativação são aleatórios com 256 bits. Apenas SHA-256 persiste. Cookie de sessão HttpOnly/SameSite=Strict, escopo `/api`, duração de 24h; Secure configurável em HTTPS. CSRF é mantido apenas em memória no frontend e seu hash no servidor. A ativação demo exige a sessão proprietária e atualização condicional de token não vencido, não revogado e não consumido. Nenhum ID interno entra em URL de navegador.

O limite de 32 KiB é aplicado durante leitura do corpo; requisições de mutação exigem Origin exata e 90 mutações/minuto/IP/processo. O limite local não deve ser interpretado como proteção distribuída. Logs de acesso Uvicorn desabilitados nos comandos fornecidos. Não há analytics, telemetria configurada ou armazenamento de chat.

Organização: `api` concentra transporte; `domain` valida dados e deriva configuração; `db` contém tabelas/conexões; `security` resolve sessão; `services` contém retenção; `adapters` define limites de integração. `main.py` é somente o entrypoint ASGI.

Expansão: PostgreSQL requer driver/configuração, migrações verificadas em PostgreSQL e testes de concorrência nesse banco. Datas são epoch UTC; fuso IANA é persistido e validado. Janela de sono usa aritmética modular ao cruzar meia-noite. Nenhum worker de lembretes existe; seu agendamento fica para sprint futuro.

Fontes técnicas consultadas: [SQLAlchemy: SQLite e foreign keys](https://docs.sqlalchemy.org/en/20/dialects/sqlite.html), [FastAPI: origens e CORS](https://fastapi.tiangolo.com/tutorial/cors/), [notas de versão do FastAPI](https://fastapi.tiangolo.com/release-notes/). As versões efetivamente instaladas e testadas estão nos locks.
