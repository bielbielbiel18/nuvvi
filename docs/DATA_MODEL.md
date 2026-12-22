# Modelo de dados

Revisão Alembic `001`; timestamps em epoch UTC. JSON usa o tipo portátil SQLAlchemy JSON. Identificadores internos de usuário são UUIDs; o cliente não os escolhe nem os usa para autorização.

| Tabela | Conteúdo e restrições |
| --- | --- |
| users | UUID PK, apelido opcional, fuso, criação |
| onboarding_profiles | user_id PK/FK, versão, respostas validadas JSON, atualização |
| agent_profiles | user_id PK/FK, configuração determinística JSON com versão |
| sessions | hash PK, hash CSRF, user_id nullable FK, expiração |
| consents | UUID PK, user_id FK indexada, finalidade, versão do texto, estado concedido/recusado, momento |
| activation_tokens | hash PK, user_id FK indexada, expiração, consumed_at, revoked |
| channel_links | user_id PK/FK, provider=web_demo, status=linked |
| events | UUID PK, user_id FK, sessão, chave idempotente, hash de payload; UNIQUE(sessão,chave) |

As FKs do usuário usam ON DELETE CASCADE. Excluir usuário elimina perfil, configuração, consentimentos, tokens, vínculo, eventos e sessões vinculadas. Sessões anônimas expiradas são removidas na inicialização de sessão. Preferências de lembretes recusadas são normalizadas para listas vazias e consentimento falso. Atualizações adicionam eventos de consentimento com estado atual; o histórico é exportado. Consentimento de lembretes não representa autorização para envio real.

Não existem tabelas de conversas, memória, refeições, hidratação ou lembretes neste sprint: esses recursos não são implementados. Não há telefone nem identificador de WhatsApp real. Token bruto só aparece no JSON transitório da sessão autenticada; não é salvo, logado ou incluído em querystring. O vínculo fictício é sempre identificado como demo.

Exportação retorna respostas, configuração, versão, histórico de consentimentos e estado do canal fictício; hashes internos e IDs são omitidos. A sessão é necessária para exportar/excluir. Sem sessão válida, o perfil não tem mecanismo de recuperação neste MVP.

## 21/12/2026 · Integrações de teste

Migração 003 adiciona test_channels, provider_events e provider_calls. Consulte [Integrações](INTEGRATIONS.md) para expiração, exclusão e limites.
