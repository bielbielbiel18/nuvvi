import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import {
  ExperiencePreview,
  type PreviewFocus,
} from "../components/ExperiencePreview";

const styles = {
  direto: { label: "Direto", prefix: "", ending: "" },
  leve: {
    label: "Leve",
    prefix: "Vamos simplificar? ",
    ending: " Um passo de cada vez.",
  },
  explicativo: {
    label: "Explicativo",
    prefix: "Vamos entender juntos. ",
    ending:
      " Assim, fica mais fácil pensar no que faz sentido para a sua semana.",
  },
};
type Tone = keyof typeof styles;
export default function Landing() {
  const [focus, setFocus] = useState<PreviewFocus>("organização");
  const [tone, setTone] = useState<Tone>("leve");
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                { opacity: 0.35, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" },
            );
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    root.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="landing-page">
      <section className="landing-intro">
        <div className="shell">
          <div className="hero-heading">
            <a className="intro-badge" href="#demonstracao">
              <span className="live-dot" />
              Conheça a experiência Nuvvi <Icon name="arrow" />
            </a>
            <h1>
              Inteligência que <br />
              nutre <span>a vida.</span>
            </h1>
            <p>
              Organize sua rotina, acompanhe seus hábitos e descubra uma forma
              mais simples de cuidar de você.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/comecar">
                Criar meu perfil <Icon name="arrow" />
              </Link>
              <a className="button secondary" href="#como-funciona">
                Como funciona <Icon name="arrow" />
              </a>
            </div>
            <div className="hero-reassurance">
              <span>
                <Icon name="check" />
                No seu ritmo
              </span>
              <span>
                <Icon name="check" />
                Sem julgamentos
              </span>
              <span>
                <Icon name="check" />
                Sem cartão
              </span>
            </div>
          </div>
          <ExperiencePreview focus={focus} onFocus={setFocus} />
        </div>
      </section>
      <section className="promise-strip shell" aria-label="A essência da Nuvvi">
        <p>Pequenos hábitos. Mais espaço para viver.</p>
        <div>
          <span>
            Nutrição<span className="small-star">✳</span>
          </span>
          <span>
            Vida<span className="small-star">✳</span>
          </span>
          <span>Vitalidade</span>
        </div>
      </section>
      <section
        className="section shell how-section"
        id="como-funciona"
        data-reveal
      >
        <div className="center-heading">
          <span className="eyebrow">COMEÇAR PODE SER SIMPLES</span>
          <h2>
            Você conta um pouco.
            <br />
            <span>A Nuvvi acompanha o seu jeito.</span>
          </h2>
          <p>
            Sem fórmulas prontas. O primeiro passo é entender
            <br className="desktop-break" /> o que cabe no seu dia.
          </p>
        </div>
        <div className="how-cards">
          {[
            {
              n: "01",
              icon: "profile" as const,
              title: "Um pouco de você.",
              text: "Conte seus objetivos e preferências em um questionário simples, uma etapa por vez.",
            },
            {
              n: "02",
              icon: "settings" as const,
              title: "Tudo do seu jeito.",
              text: "Escolha o tom, o tamanho das mensagens e o que faz sentido para a sua rotina.",
            },
            {
              n: "03",
              icon: "chat" as const,
              title: "Agora, a conversa.",
              text: "Revise, salve seu perfil e experimente a conversa de demonstração aqui no site.",
            },
          ].map((item) => (
            <article key={item.n}>
              <span className="how-number">{item.n}</span>
              <div className="illustrated-icon">
                <Icon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="section-action">
          <Link className="button" to="/comecar">
            Vamos começar? <Icon name="arrow" />
          </Link>
          <small>Na demonstração, use apenas dados fictícios.</small>
        </div>
      </section>
      <section
        className="section shell conversation-section"
        id="personalizacao"
        data-reveal
      >
        <div className="conversation-art">
          <div className="art-small-label">EXEMPLO FICTÍCIO · SEM IA ATIVA</div>
          <div className="conversation-window">
            <div className="conversation-window-header">
              <img src="/brand/symbol-light.png" alt="" />
              <div>
                <strong>Nuvvi</strong>
                <span>Seu jeito de conversar</span>
              </div>
              <span className="conversation-dots" aria-hidden="true">
                ···
              </span>
            </div>
            <div className="conversation-window-body">
              <span className="chat-day">UMA CONVERSA POSSÍVEL</span>
              <p className="preview-chat-bubble visitor">
                Quero organizar melhor minhas compras.
              </p>
              <div className="sample-reply" aria-live="polite">
                <img src="/brand/symbol.png" alt="" />
                <p key={tone}>
                  {styles[tone].prefix}Confira o que já tem na cozinha antes de
                  fazer sua lista de compras.{styles[tone].ending}
                </p>
              </div>
              <div className="conversation-choice">
                <Icon name="spark" />
                Seu tom: {styles[tone].label.toLowerCase()}
              </div>
            </div>
          </div>
          <div className="art-float-label">
            <Icon name="check" />A conversa começa nas suas escolhas.
          </div>
        </div>
        <div className="split-copy">
          <span className="eyebrow">
            HUMANA NO JEITO. SIMPLES NO DIA A DIA.
          </span>
          <h2>
            A mesma Nuvvi.
            <br />
            <span>Uma conversa com a sua cara.</span>
          </h2>
          <p>
            Tem quem goste de ir direto ao ponto. Tem quem prefira entender cada
            detalhe. Aqui, você escolhe o tom da conversa.
          </p>
          <fieldset className="tone-selector">
            <legend>Experimente um estilo</legend>
            <div>
              {(Object.keys(styles) as Tone[]).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={tone === value}
                  onClick={() => setTone(value)}
                >
                  {styles[value].label}
                </button>
              ))}
            </div>
          </fieldset>
          <Link to="/comecar" className="button">
            Personalizar meu perfil <Icon name="arrow" />
          </Link>
          <small>
            Exemplo por regras. Não substitui orientação profissional.
          </small>
        </div>
      </section>
      <section className="resources-area" id="recursos">
        <div className="section shell" data-reveal>
          <div className="center-heading">
            <span className="eyebrow">ESPAÇO PARA O QUE IMPORTA</span>
            <h2>
              Menos complicação.
              <br />
              <span>Mais cuidado na rotina.</span>
            </h2>
            <p>
              Conheça o que você já pode experimentar
              <br className="desktop-break" /> e o que estamos preparando para o
              futuro.
            </p>
          </div>
          <div className="resource-grid">
            <article className="resource-feature">
              <div className="resource-copy">
                <span className="feature-state">
                  <span className="live-dot" />
                  DISPONÍVEL NO DEMO
                </span>
                <h3>
                  Um perfil seu.
                  <br />
                  De verdade.
                </h3>
                <p>
                  Suas preferências ficam salvas, podem ser editadas e dão forma
                  à conversa de demonstração.
                </p>
                <Link to="/comecar" className="text-link">
                  Criar meu perfil <Icon name="arrow" />
                </Link>
              </div>
              <div className="mini-profile">
                <span className="avatar">A</span>
                <h4>Alex fictício</h4>
                <p>Meu perfil, minhas escolhas.</p>
                <div>
                  <Icon name="leaf" />
                  <span>Foco em organização</span>
                  <Icon name="check" />
                </div>
                <div>
                  <Icon name="chat" />
                  <span>Conversa leve e direta</span>
                  <Icon name="check" />
                </div>
                <div>
                  <Icon name="shield" />
                  <span>Controle dos meus dados</span>
                  <Icon name="check" />
                </div>
                <span className="profile-saved">
                  <span className="live-dot" />
                  Exemplo de preferências
                </span>
              </div>
            </article>
            {[
              {
                icon: "leaf" as const,
                title: "Organização alimentar",
                text: "Ideias gerais para facilitar o planejamento e as escolhas do dia a dia.",
              },
              {
                icon: "water" as const,
                title: "Água e lembretes",
                text: "Apoio aos hábitos, com frequência e horários escolhidos por você.",
              },
              {
                icon: "chat" as const,
                title: "Imagens e áudios",
                text: "Outras formas de conversar, após revisão de segurança e privacidade.",
              },
              {
                icon: "clock" as const,
                title: "Um olhar para os hábitos",
                text: "Relatórios para visualizar a rotina, sem metas ou promessas clínicas.",
              },
            ].map((item) => (
              <article className="resource-small" key={item.title}>
                <div>
                  <span className="resource-icon">
                    <Icon name={item.icon} />
                  </span>
                  <span className="status">PLANEJADO</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell privacy-section" data-reveal>
        <div className="split-copy">
          <span className="eyebrow">CUIDADO TAMBÉM É TRANSPARÊNCIA</span>
          <h2>
            Seus dados.
            <br />
            <span>Suas escolhas. Sempre.</span>
          </h2>
          <p>
            Você revisa antes de salvar, decide o que compartilhar e pode mudar
            de ideia. O controle continua com você.
          </p>
          <ul className="privacy-points">
            <li>
              <Icon name="check" />
              Edite suas preferências quando quiser.
            </li>
            <li>
              <Icon name="check" />
              Exporte ou exclua o perfil pela sua sessão.
            </li>
            <li>
              <Icon name="check" />
              Escolha não receber lembretes.
            </li>
          </ul>
          <Link className="button secondary" to="/privacidade">
            Entenda nossa proposta <Icon name="arrow" />
          </Link>
        </div>
        <div className="privacy-art">
          <div className="privacy-seal">
            <Icon name="shield" />
          </div>
          <div className="privacy-card">
            <div>
              <span>Seu perfil de demonstração</span>
              <Icon name="shield" />
            </div>
            <strong>Você no controle.</strong>
            <p>
              Apenas dados fictícios.
              <br />
              Nenhum envio ao Gemini ou WhatsApp.
            </p>
            <span className="privacy-caption">
              REVISAR · EDITAR · EXPORTAR · EXCLUIR
            </span>
          </div>
          <span className="privacy-orbit orbit-a" />
          <span className="privacy-orbit orbit-b" />
        </div>
      </section>
      <section className="demo-callout shell" data-reveal>
        <div className="demo-callout-copy">
          <span className="eyebrow">
            DO SEU JEITO, DO PRIMEIRO AO ÚLTIMO PASSO
          </span>
          <h2>
            Seu bem-estar
            <br />
            começa com <span>você.</span>
          </h2>
          <p>
            Escolhas simples. Um perfil individual.
            <br />
            Uma conversa que respeita o seu ritmo.
          </p>
          <Link className="button lime" to="/comecar">
            Experimentar a Nuvvi <Icon name="arrow" />
          </Link>
          <small>Sem cartão. Sem envio de mensagens externas.</small>
        </div>
        <div className="callout-orbits" aria-hidden="true">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-ring ring-three" />
          <div className="callout-brand">
            <img src="/brand/symbol-light.png" alt="" />
          </div>
          <span className="orbit-pill orbit-pill-a">
            <Icon name="leaf" />
            Sua rotina
          </span>
          <span className="orbit-pill orbit-pill-b">
            <Icon name="chat" />
            Seu ritmo
          </span>
          <span className="orbit-pill orbit-pill-c">
            <Icon name="spark" />
            Sua Nuvvi
          </span>
        </div>
      </section>
      <section className="section shell faq" data-reveal>
        <div>
          <span className="eyebrow">PODE PERGUNTAR</span>
          <h2>
            Comece com
            <br />
            <span>tudo mais claro.</span>
          </h2>
          <p>Algumas respostas para você conhecer a Nuvvi com tranquilidade.</p>
          <Link className="button secondary" to="/comecar">
            Conhecer a demonstração <Icon name="arrow" />
          </Link>
        </div>
        <div className="faq-list">
          {[
            [
              "O que é a Nuvvi?",
              "Uma plataforma em desenvolvimento para apoiar a organização da rotina, hábitos e educação alimentar, com uma experiência acolhedora e sem julgamentos.",
            ],
            [
              "Como funciona a demonstração?",
              "Você cria um perfil com dados fictícios, revisa suas preferências e experimenta uma conversa gerada por regras. O perfil é salvo no banco local. Não há IA generativa ativa.",
            ],
            [
              "A Nuvvi substitui um nutricionista?",
              "Não. A Nuvvi não realiza diagnóstico, tratamento, prescrição dietética ou planos alimentares individuais.",
            ],
            [
              "Quanto vai custar?",
              "Os custos futuros ainda não estão definidos. Esta demonstração não pede cartão nem faz cobranças. A operação depende de infraestrutura, internet e energia.",
            ],
            [
              "Já posso usar pelo WhatsApp?",
              "Ainda não. A demonstração acontece no site. O canal oficial depende de disponibilidade, revisão dos termos e custos; não há promessa de gratuidade em produção.",
            ],
          ].map(([q, a], i) => (
            <details key={q} open={i === 0 ? true : undefined}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing-section">
        <div className="shell">
          <span className="eyebrow">NUTRIÇÃO. VIDA. VITALIDADE.</span>
          <h2>
            Que tal dar
            <br />
            <span>o primeiro passo?</span>
          </h2>
          <p>Uma nova forma de olhar para a sua rotina começa aqui.</p>
          <Link className="button" to="/comecar">
            Criar meu perfil <Icon name="arrow" />
          </Link>
          <small>Experimente com dados fictícios. No seu tempo.</small>
        </div>
      </section>
    </div>
  );
}
