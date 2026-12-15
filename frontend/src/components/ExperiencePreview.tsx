import { Logo } from "./Layout";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export const previewFocus = {
  organização: {
    title: "Organizar minhas refeições",
    description: "Mais praticidade no dia a dia",
    question: "Como posso facilitar minha rotina?",
    reply:
      "Antes de fazer a lista de compras, confira o que já tem na cozinha. Um pequeno passo para uma semana mais organizada.",
  },
  hidratação: {
    title: "Lembrar de beber água",
    description: "Dar mais espaço a esse hábito",
    question: "Como posso lembrar da água?",
    reply:
      "Deixar sua garrafa em um lugar visível pode ajudar a lembrar da água durante o dia. Adapte esse cuidado à sua rotina, sem cobranças.",
  },
  constância: {
    title: "Ter mais constância",
    description: "Respeitar meu próprio ritmo",
    question: "Por onde eu posso começar?",
    reply:
      "Escolha um momento do seu dia para organizar a rotina. Começar pequeno também é começar. Você pode ajustar o caminho quando precisar.",
  },
};
export type PreviewFocus = keyof typeof previewFocus;

export function ExperiencePreview({
  focus,
  onFocus,
}: {
  focus: PreviewFocus;
  onFocus: (v: PreviewFocus) => void;
}) {
  const [panel, setPanel] = useState<"profile" | "chat">("profile");
  const p = previewFocus[focus];
  return (
    <div className="experience-wrap" id="demonstracao">
      <div className="preview-caption">
        <span>Um pouquinho de como vai ser.</span>
        <svg viewBox="0 0 90 40" aria-hidden="true">
          <path d="M4 4c10 27 53 32 76 12m-13-3 14 2-3 14" />
        </svg>
      </div>
      <div className="experience-frame">
        <aside className="preview-sidebar">
          <Logo />
          <div className="preview-person">
            <span className="avatar">A</span>
            <div>
              <strong>Alex</strong>
              <small>Perfil fictício</small>
            </div>
            <span className="example-dot" />
          </div>
          <div
            className="preview-switch"
            role="group"
            aria-label="Prévia da experiência"
          >
            <button
              type="button"
              aria-pressed={panel === "profile"}
              onClick={() => setPanel("profile")}
            >
              <Icon name="profile" />
              Meu perfil
            </button>
            <button
              type="button"
              aria-pressed={panel === "chat"}
              onClick={() => setPanel("chat")}
            >
              <Icon name="chat" />
              Minha conversa
            </button>
          </div>
          <div className="preview-sidebar-bottom">
            <Icon name="shield" />
            <p>
              Você escolhe.
              <br />
              Você pode mudar.
            </p>
          </div>
        </aside>
        <div className="preview-content">
          <div className="preview-toolbar">
            <span>
              <span className="live-dot" />
              DEMONSTRAÇÃO INTERATIVA
            </span>
            <span className="preview-status">Dados fictícios</span>
          </div>
          <div className="preview-welcome">
            <div>
              <p>Um perfil que começa com você.</p>
              <h2>Seu ritmo, Alex.</h2>
            </div>
            <div className="preview-symbol">
              <img src="/the-icon/mascote-bicolor.svg" alt="" />
            </div>
          </div>
          <div className="preview-body" aria-live="polite">
            {panel === "profile" ? (
              <>
                <div className="preview-stats">
                  <div>
                    <span>
                      <Icon name="leaf" />
                      Meu foco
                    </span>
                    <strong>{p.title}</strong>
                    <small>{p.description}</small>
                  </div>
                  <div>
                    <span>
                      <Icon name="chat" />
                      Meu estilo
                    </span>
                    <strong>Leve e direto</strong>
                    <small>Mensagens curtas, do meu jeito</small>
                  </div>
                  <div>
                    <span>
                      <Icon name="clock" />
                      Meus lembretes
                    </span>
                    <strong>Sem lembretes</strong>
                    <small>Você decide a frequência</small>
                  </div>
                </div>
                <div className="preview-lower">
                  <div className="preview-preferences">
                    <h3>O que faz sentido para você?</h3>
                    <p>Experimente mudar o foco deste exemplo.</p>
                    <div
                      className="focus-options"
                      role="group"
                      aria-label="Foco do perfil fictício"
                    >
                      {(Object.keys(previewFocus) as PreviewFocus[]).map(
                        (v) => (
                          <button
                            key={v}
                            type="button"
                            aria-pressed={focus === v}
                            onClick={() => onFocus(v)}
                          >
                            {focus === v && <Icon name="check" />}
                            {v}
                          </button>
                        ),
                      )}
                    </div>
                    <div className="preview-footnote">
                      <Icon name="shield" />
                      Suas escolhas podem mudar. Seu perfil também.
                    </div>
                  </div>
                  <div className="preview-message">
                    <div>
                      <img src="/the-icon/mascote-bicolor.svg" alt="" />
                      <strong>Uma ideia da Nuvvi</strong>
                    </div>
                    <p key={focus}>{p.reply}</p>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setPanel("chat")}
                    >
                      Ver exemplo de conversa <Icon name="arrow" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="preview-conversation">
                <div className="preview-chat-head">
                  <img src="/the-icon/mascote-bicolor.svg" alt="" />
                  <div>
                    <strong>Nuvvi</strong>
                    <small>Exemplo por regras · sem IA ativa</small>
                  </div>
                </div>
                <p className="preview-chat-bubble visitor">{p.question}</p>
                <p className="preview-chat-bubble">{p.reply}</p>
                <p className="preview-chat-note">
                  Este exemplo não é uma conversa real no WhatsApp.
                </p>
                <Link to="/comecar" className="button small">
                  Quero criar meu perfil <Icon name="arrow" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="preview-disclaimer">
        Exemplo fictício. O perfil desta demonstração é criado só depois da sua
        confirmação.
      </p>
    </div>
  );
}
