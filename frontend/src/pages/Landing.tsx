import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Utensils,
  Droplet,
  CalendarDays,
  Plus,
} from "lucide-react";
const ExtraDemo = lazy(() => import("../components/ExtraDemo"));
const topics = [
  {
    title: "Alimentação",
    icon: Utensils,
    question: "Tenho pouco tempo para organizar minhas refeições.",
    answer:
      "Vamos pensar em opções práticas que façam sentido para sua rotina?",
    text: "Conte o que gosta de comer e quanto tempo tem para preparar as refeições.",
  },
  {
    title: "Hidratação",
    icon: Droplet,
    question: "Sempre esqueço de beber água durante o trabalho.",
    answer:
      "Que tal aproveitar momentos da sua rotina para se lembrar de fazer pequenas pausas?",
    text: "Registre quanto costuma beber e escolha os horários em que gostaria de receber lembretes.",
  },
  {
    title: "Organização",
    icon: CalendarDays,
    question: "Minha rotina muda bastante durante a semana.",
    answer:
      "Podemos pensar em hábitos mais flexíveis, que se adaptem ao seu dia.",
    text: "Inclua seus horários de trabalho, descanso e atividade física no perfil.",
  },
];
const steps = [
  [
    "Conte sobre você",
    "Escolha um objetivo e responda às perguntas no seu ritmo.",
  ],
  [
    "Personalize seu perfil",
    "Revise suas preferências e escolha o tom das respostas.",
  ],
  [
    "Converse com a Nuvvi",
    "Teste uma conversa simulada com base nas suas escolhas.",
  ],
];
const questions = [
  [
    "Como a Nuvvi usa minhas respostas?",
    "A demonstração organiza suas escolhas em um perfil e usa regras para adaptar exemplos de conversa ao seu objetivo e ao seu jeito de falar.",
  ],
  [
    "A Nuvvi substitui um nutricionista?",
    "Não. A Nuvvi ajuda a organizar hábitos. Diagnósticos, tratamentos e planos alimentares individuais exigem acompanhamento profissional.",
  ],
  [
    "Já posso conversar pelo WhatsApp?",
    "A demonstração funciona aqui no site. O WhatsApp é opcional e restrito a um número de teste autorizado. Não enviamos lembretes.",
  ],
  [
    "Onde ficam meus dados?",
    "Use apenas dados fictícios. O perfil é salvo no servidor após sua confirmação. Você pode editar, exportar e excluir os dados pela mesma sessão, que dura até 24 horas.",
  ],
];
function Conversation() {
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (!typing) return;
    const id = setTimeout(() => setTyping(false), 480);
    return () => clearTimeout(id);
  }, [active, typing]);
  const current = topics[active];
  return (
    <div className="icon-stage" id="demonstracao">
      <div className="icon-orbit">
        <img
          key={active}
          src="/the-icon/mascote-volume.png"
          alt="Mascote da Nuvvi"
          width="348"
          height="348"
          fetchPriority="high"
        />
      </div>
      <div className="icon-dialog" aria-live="polite" aria-atomic="true">
        <p key={active}>{current.question}</p>
        <p key={typing ? "typing" : "reply"}>
          {typing ? "Digitando…" : current.answer}
        </p>
      </div>
      <div
        className="icon-switch"
        role="group"
        aria-label="Exemplos de conversa"
      >
        {topics.map(({ title, icon: Icon }, i) => (
          <button
            key={title}
            aria-pressed={i === active}
            onClick={() => {
              if (i === active) return;
              setActive(i);
              setTyping(
                !matchMedia("(prefers-reduced-motion: reduce)").matches,
              );
            }}
          >
            <Icon size={16} />
            {title}
          </button>
        ))}
      </div>
      <small>Conversa de demonstração</small>
    </div>
  );
}
export default function Landing() {
  const [more, setMore] = useState(() =>
    ["#personalizacao", "#canal"].includes(location.hash),
  );
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(
          location.hash === "#canal"
            ? "personalizacao"
            : location.hash.slice(1),
        )
        ?.scrollIntoView();
  }, []);
  return (
    <div className="v3">
      <section className="icon-hero shell">
        <div className="icon-copy">
          <h1>
            Sua rotina. <br />
            Seu ritmo. <br />
            <em>Sua Nuvvi.</em>
          </h1>
          <p>
            Organize refeições, hidratação e horários com um assistente que
            respeita suas preferências.
          </p>
          <div className="icon-actions">
            <Link className="button" to="/comecar">
              Experimentar demonstração <ArrowRight size={19} />
            </Link>
            <a href="#como-funciona">
              Veja como funciona <ChevronDown size={16} />
            </a>
          </div>
        </div>
        <Conversation />
      </section>
      <section id="recursos" className="icon-resources">
        <div className="shell">
          <h2>O que faz parte do seu dia?</h2>
          <div className="icon-columns">
            {topics.map(({ title, icon: Icon, text }, i) => (
              <article key={title}>
                <Icon size={30} strokeWidth={1.65} />
                <h3>{i === 2 ? "Rotina" : title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div id="personalizacao">
            <button
              aria-expanded={more}
              aria-controls="examples"
              className="icon-expand"
              onClick={() => setMore(!more)}
            >
              {more ? "Fechar exemplos" : "Explorar um perfil de exemplo"}
              <ChevronDown size={18} />
            </button>
            <div id="examples" hidden={!more}>
              {more && (
                <Suspense fallback={<p role="status">Carregando exemplos…</p>}>
                  <ExtraDemo />
                </Suspense>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="icon-steps shell" id="como-funciona">
        <h2>Como funciona</h2>
        <div className="icon-columns">
          {steps.map(([title, desc], i) => (
            <article key={title}>
              <b>0{i + 1}</b>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="icon-faq shell" id="duvidas">
        <h2>Dúvidas frequentes</h2>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="icon-end shell">
        <img
          width="128"
          height="128"
          src="/the-icon/mascote-bicolor.svg"
          alt=""
        />
        <div>
          <h2>Vamos conhecer sua rotina?</h2>
          <p>
            Cada pessoa é diferente. Sua experiência com a Nuvvi também será.
          </p>
        </div>
        <Link className="button" to="/comecar">
          Começar minha experiência <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
