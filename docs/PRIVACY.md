# Privacidade e limites operacionais

Escopo: demonstração local com dados sintéticos e maiores de 18 anos. Nenhuma aprovação jurídica ou certificação LGPD é alegada. Textos públicos em `/privacidade` e `/termos` são minutas versionadas `2026-12-v2`.

Minimização: apelido opcional, fuso, objetivos não clínicos, rotina, hábitos e preferências. Não coletar peso, altura, data de nascimento exata, telefone, condições médicas ou alergias. Campos de texto têm limites e avisos. Não existe detector confiável de dados reais: a confirmação sintética e os avisos não tornam esta versão apta a coleta pública.

Rascunho em RAM, perdido ao recarregar/sair. Sessão técnica não armazena respostas antes de consentimento. Perfil salvo apenas após revisão e aceite final. Mensagens do demo vêm de botões de tema; não há campo livre, envio de mídia ou armazenamento de conversa. Não há analytics. Os testes externos opcionais têm autorizações próprias e enviam somente os dados descritos em [Integrações](INTEGRATIONS.md).

Direitos operacionais implementados: revisar, editar, exportar e excluir o próprio perfil na sessão. Lembretes são opcionais, desativados por padrão; ao recusar, dependências são limpas no servidor. Revogação de preferências é registrada em novo estado de consentimento. Excluir remove registros relacionados e invalida sessão/tokens, mas não elimina cópias do banco feitas fora da aplicação.

Retenção proposta: sete dias sem atualização para dados fictícios. `python -m app.cli retention` mostra a contagem; `--apply` executa exclusão. Nenhum job foi agendado. O operador deve executar/agendar o comando; não há exclusão automática enquanto isso. Sessões expiram em 24 horas. Tokens de ativação expiram em dez minutos. Nenhum backup automático foi criado.

SQLite não está criptografado; acesso ao diretório, backups e conta do sistema operacional são parte do limite de segurança. Não compartilhar a pasta ou abrir as portas na rede. Acesso ao computador/banco permite ler dados fictícios e alterar credenciais. Não armazenar segredos no repositório. HTTPS, cookies Secure, autenticação recuperável, armazenamento de segredos, política de backups, retenção automatizada, controlador/canal de atendimento e revisão de termos são condições ainda pendentes de produção.

CSRF depende de sessão e Origin exata. Múltiplas abas podem renovar o token CSRF, exigindo recarregamento da aba anterior. Rate limit local reinicia com o processo; produção requer limitação apropriada no proxy e por identidade. A exportação é um arquivo baixado sob controle do usuário e não é removida pela exclusão do banco.
