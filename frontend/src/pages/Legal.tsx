import { Link, useLocation } from "react-router-dom";
export default function Legal() {
  const { pathname } = useLocation();
  const privacy = pathname === "/privacidade",
    contact = pathname === "/contato";
  return (
    <article className="legal shell">
      <Link className="text-link" to="/">
        ← Início
      </Link>
      <span className="eyebrow">TRANSPARÊNCIA NUVVI</span>
      <h1>
        {contact
          ? "Vamos manter a conversa aberta."
          : privacy
            ? "Sua privacidade importa."
            : "Termos da demonstração."}
      </h1>
      {contact ? (
        <>
          <p>
            O canal oficial de contato e suporte ainda não foi definido. Não há
            endereço, telefone ou e-mail público confirmado nesta versão.
          </p>
          <p>
            Para problemas nesta demonstração local, procure a pessoa
            responsável pela sua instalação. Você pode exportar e excluir seu
            perfil na tela de conclusão.
          </p>
        </>
      ) : (
        <>
          <p className="notice">
            <strong>Minuta — pendente de revisão jurídica.</strong>
            <br />
            Versão 2026-12-v2 · 21 de dezembro de 2026. Este texto não
            representa certificação de conformidade com a LGPD.
          </p>
          {privacy ? (
            <>
              <h2>O que esta versão armazena</h2>
              <p>
                Somente perfis de demonstração com dados fictícios: apelido
                opcional, fuso, objetivos não clínicos, rotina, preferências e
                comunicação. O diário opcional registra data, volume de água,
                número de refeições e conclusão do hábito a cada toque nos
                controles. A finalidade é testar cadastro, edição e
                personalização por regras.
              </p>
              <h2>Quando os dados são salvos</h2>
              <p>
                O rascunho permanece na memória da página, sem localStorage ou
                analytics. Uma sessão técnica opaca, com validade de 24 horas,
                permite acesso privado. O perfil só é salvo após consentimento,
                confirmação 18+ e confirmação final de dados sintéticos.
                Registramos versão, finalidade, estado e momento do aceite.
                Preferências de lembretes têm aceite separado. A transferência
                opcional usa um código de uso único, válido por até dez minutos.
                Quem tiver o código poderá assumir a sessão e acessar o perfil.
                A troca encerra o acesso anterior e mantém o vencimento
                original.
              </p>
              <h2>Armazenamento e acesso</h2>
              <p>
                Os dados ficam em SQLite no computador que executa o servidor. O
                arquivo não é criptografado: quem tem acesso a ele pode ler os
                dados. Não envie informações reais ou de saúde. A aplicação não
                faz cópias de segurança automáticas. A simulação local não envia
                dados aos provedores.
              </p>
              <h2>Testes externos opcionais</h2>
              <p>
                Quando habilitados, dependem da sua confirmação separada. O
                Google pode processar o tema e categorias fictícias de objetivo,
                tom, tamanho e flexibilidade da rotina para selecionar uma
                sugestão e melhorar seus serviços. Não enviamos ao Gemini
                telefone, apelido, diário, mensagens ou campos de texto livre.
              </p>
              <p>
                No teste do WhatsApp, a Meta processa o número, o código e as
                mensagens. A Nuvvi mantém o número autorizado na configuração do
                servidor, um identificador protegido do vínculo até o fim da
                sessão e referências técnicas para evitar repetições. Não
                armazena o conteúdo das mensagens. Desconecte em Meu perfil ou
                envie sair. Excluir o perfil não remove o histórico da Meta ou
                do Google.
              </p>
              <h2>Revisão, exportação e exclusão</h2>
              <p>
                Pela mesma sessão, você pode editar, exportar e excluir o
                perfil. A exclusão remove os registros vinculados e revoga
                sessões e códigos. Cópias manuais do banco não podem ser
                apagadas pela aplicação. Sem a sessão válida, esta versão não
                oferece recuperação; o operador local precisa executar a
                política de retenção.
              </p>
              <h2>Retenção e limites</h2>
              <p>
                Perfis fictícios permanecem até exclusão. Há uma rotina
                administrativa de limpeza de perfis com mais de 7 dias; sua
                execução deve ser agendada pelo operador. Conversas da
                demonstração não são armazenadas. Um lançamento público depende
                de revisão jurídica, definição do controlador e canal de
                atendimento, retenção automatizada e infraestrutura segura.
              </p>
            </>
          ) : (
            <>
              <h2>Escopo e elegibilidade</h2>
              <p>
                Demonstração experimental, exclusiva para maiores de 18 anos
                usando dados fictícios. Ela permite criar um perfil, configurar
                preferências e experimentar respostas locais por regras.
              </p>
              <h2>Limites do produto</h2>
              <p>
                A Nuvvi não é profissional de saúde e não oferece diagnóstico,
                tratamento, prescrição dietética, planos alimentares
                personalizados ou promessa de resultados. O modo simulado é
                local. Testes externos de Gemini e WhatsApp dependem de
                configuração e autorização adicionais.
              </p>
              <h2>Custos e disponibilidade</h2>
              <p>
                Não há cartão, cobrança automática ou API paga nesta versão.
                Infraestrutura, energia, internet e operação podem gerar custos.
                Preços e disponibilidade das integrações futuras não estão
                definidos; não há promessa de gratuidade permanente.
              </p>
              <h2>Suas escolhas</h2>
              <p>
                Você pode recusar o cadastro, optar por não configurar
                lembretes, editar preferências e excluir seus dados. Lembretes
                reais exigirão nova avaliação antes de qualquer ativação.
              </p>
            </>
          )}
          <h2>Contato e responsabilidade</h2>
          <p>
            Os dados do controlador e o canal oficial de atendimento ainda serão
            definidos. Consulte a <Link to="/contato">página de contato</Link>.
            Esta demonstração não deve ser aberta à coleta pública de dados
            reais.
          </p>
        </>
      )}
    </article>
  );
}
