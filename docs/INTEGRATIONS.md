# Integrações — desativadas por construção

## Estado real

| Componente | Implementado | Não implementado |
| --- | --- | --- |
| Personalização | regras, schema, versão, preferências isoladas | inferência por Gemini |
| GeminiAdapter | interface, erro de bloqueio e testes | SDK/transporte, retries, circuit breaker, quotas, saída do modelo |
| WhatsAppAdapter | interface de envio bloqueada e verificador HMAC testado | challenge operacional, parser oficial, deduplicação de IDs do provedor, armazenamento de remetente, envio |
| Vinculação demo | token aleatório, hash, TTL, revogação, consumo único, concorrência | associação a telefone externo |
| Webhooks | GET/POST retornam 503 por padrão | processamento de evento real |

As variáveis `GEMINI_ENABLED` e `WHATSAPP_ENABLED` estão documentadas para a próxima etapa, mas não ligam o transporte neste sprint. Mesmo se definidas como true, os adaptadores recusam chamadas. Isto evita que uma mudança de configuração exponha dados ou gere custos sem a implementação e revisão completas. Não há credenciais nem dependência de `google-genai` instalada; o SDK oficial será adicionado e fixado quando a integração for implementada. O demo não precisa dele.

## Contrato futuro Gemini

Usar exclusivamente o SDK oficial `google-genai` no backend, lendo `GEMINI_API_KEY` e `GEMINI_MODEL` do ambiente. Modelo, disponibilidade, termos e tratamento de dados devem ser verificados na documentação oficial vigente no momento da ativação. Não enviar perfil real, nome, telefone, mensagens, saúde ou mídia à camada gratuita. Trocar nome por UUID não torna o conjunto anônimo.

Antes de habilitar: classificar dados, estabelecer base/consentimento aplicável e elegibilidade do uso gratuito; bloquear dados não elegíveis; limites locais de chamadas/tokens, timeout, backoff limitado para 429, circuit breaker e fallback por regras; validação de saída estruturada; nenhuma execução de conteúdo do modelo; regras do sistema separadas de contexto; nenhum comando de memória ou agendamento sem validação backend. Nada disso é apresentado como já operacional.

## Contrato futuro WhatsApp oficial

Usar somente WhatsApp Business Platform. Link `wa.me` só existe após configurar número empresarial e canal elegível; incluir apenas código opaco, nunca respostas/PII. A pessoa confirma envio. Validar challenge e HMAC sobre corpo bruto antes de parsear. Deduplicar pelo ID oficial em uma transação com consumo do token e vínculo de remetente protegido. Exigir correspondência com telefone pré-verificado quando existente. Não transferir perfil já vinculado sem recuperação autenticada. Não tratar token de ativação como senha permanente.

O mecanismo de token deste sprint é reutilizável no domínio, mas o endpoint demo exige a sessão proprietária; um webhook oficial precisará de autorização por assinatura e verificações adicionais. Nunca liberar o endpoint demo para vincular remetentes reais. Verificar templates, opt-in, janela de conversa, limites e preços. Proatividade e qualquer envio cobrável devem permanecer bloqueados até autorização/validação explícita. Não usar bibliotecas não oficiais ou automação de WhatsApp Web.

Fontes a consultar antes da ativação: [Gemini API](https://ai.google.dev/gemini-api/docs), [termos Gemini](https://ai.google.dev/gemini-api/terms), [WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/). Essas integrações não foram habilitadas nem seus termos considerados aprovados nesta entrega.
