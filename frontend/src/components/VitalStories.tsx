import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  GlassWater,
  Leaf,
  MessageCircle,
  SlidersHorizontal,
  Sprout,
} from "lucide-react";
import { BotanicalLeaf } from "./VitalScene";

const examples = {
  Hidratação: [
    "Quero lembrar da água no trabalho.",
    "Uma garrafa à vista pode ajudar. Em qual pausa seria mais fácil lembrar dela?",
  ],
  Refeições: [
    "Quero registrar meu almoço.",
    "Neste exemplo, o prato tem arroz, feijão e legumes. Você revisaria a descrição antes de salvar.",
  ],
  Rotina: [
    "Minha semana muda bastante.",
    "Podemos começar por um momento que se repete, como a primeira pausa do dia.",
  ],
  Hábitos: [
    "Hoje consegui organizar o lanche.",
    "Que bom! O que ajudou hoje e você gostaria de repetir amanhã?",
  ],
  Preferências: [
    "Prefiro mensagens curtas.",
    "Combinado. Uma ideia de cada vez, do seu jeito.",
  ],
};
export function ChannelDemo() {
  const [topic, setTopic] = useState<keyof typeof examples>("Hidratação");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(false), 650);
    return () => clearTimeout(timer);
  }, [topic, pending]);
  return (
    <section className="channel-demo shell" id="canal">
      <div>
        <span className="vital-label">Conversa demonstrativa</span>
        <h2>Uma conversa que acompanha seu dia.</h2>
        <p>
          Experimente uma situação. As mensagens são exemplos fictícios de como
          seria conversar com a Nuvvi pelo WhatsApp.
        </p>
        <div
          className="scenario-switch"
          role="group"
          aria-label="Situação da conversa"
        >
          {(Object.keys(examples) as (keyof typeof examples)[]).map((k) => (
            <button
              key={k}
              aria-pressed={topic === k}
              onClick={() => {
                if (k !== topic) {
                  setTopic(k);
                  setPending(
                    !matchMedia("(prefers-reduced-motion:reduce)").matches,
                  );
                }
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="channel-screen">
        <div className="channel-head">
          <img src="/the-icon/mascote-bicolor.svg" alt="" />
          <div>
            <strong>Nuvvi</strong>
            <small>Simulação · sem envio externo</small>
          </div>
        </div>
        <div className="channel-log" aria-live="polite">
          <p className="phone-sent">{examples[topic][0]}</p>
          {pending ? (
            <p className="typing" aria-label="Nuvvi digitando">
              <i />
              <i />
              <i />
            </p>
          ) : (
            <p key={topic} className="phone-received">
              {examples[topic][1]}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
export function VitalBento() {
  const [cups, setCups] = useState(1);
  const [person, setPerson] = useState(false);
  return (
    <section className="vital-resources shell" id="recursos">
      <div className="vital-section-title">
        <span className="vital-label">Recursos</span>
        <h2>O cuidado ganha forma.</h2>
      </div>
      <div className="vital-bento">
        <article className="tile tile-chat">
          <small>Assistente · demonstração</small>
          <h3>Seu jeito de conversar.</h3>
          <div className="mini-dialog">
            <MessageCircle />
            <span>Vamos organizar a semana?</span>
          </div>
          <a href="#canal">
            Experimentar conversa <ArrowUpRight />
          </a>
        </article>
        <article className="tile tile-water">
          <small>Hidratação · conceito</small>
          <h3>Água à vista.</h3>
          <div className="water-glasses" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <GlassWater key={i} fill={i < cups ? "#a9dfbf" : "transparent"} />
            ))}
          </div>
          <button onClick={() => setCups((cups + 1) % 4)}>
            Copos no exemplo: {cups} ↻
          </button>
        </article>
        <article className="tile tile-food">
          <div>
            <small>Alimentação · conceito</small>
            <h3>Um olhar sobre o prato.</h3>
            <p>Exemplo ilustrado de uma futura descrição por imagem.</p>
          </div>
          <div
            className="dish"
            role="img"
            aria-label="Ilustração de arroz, feijão e folhas em um prato"
          >
            <BotanicalLeaf />
          </div>
        </article>
        <article className="tile tile-routine">
          <small>Rotina · conceito</small>
          <h3>Espaço no seu dia.</h3>
          <div className="routine-row">
            <time>08:00</time>
            <span>Café da manhã</span>
            <Check />
          </div>
          <div className="routine-row">
            <time>12:30</time>
            <span>Pausa do almoço</span>
            <Leaf />
          </div>
        </article>
        <article className="tile tile-person">
          <small>Personalização · demonstração</small>
          <h3>Um perfil individual.</h3>
          <button onClick={() => setPerson(!person)}>
            <SlidersHorizontal />
            {person ? "Bia · tom explicativo" : "Alex · tom direto"} ↻
          </button>
        </article>
        <article className="tile tile-memory">
          <small>Memória inteligente · conceito</small>
          <h3>Preferências que se conectam.</h3>
          <div className="memory-map">
            <span>Rotina</span>
            <Sprout />
            <span>Preferências</span>
          </div>
        </article>
      </div>
    </section>
  );
}
