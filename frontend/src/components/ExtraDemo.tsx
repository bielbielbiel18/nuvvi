import { useState } from "react";
import { ExperiencePreview, type PreviewFocus } from "./ExperiencePreview";
import { ChannelDemo } from "./VitalStories";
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
export default function ExtraDemo() {
  const [focus, setFocus] = useState<PreviewFocus>("organização");
  const [tone, setTone] = useState<Tone>("leve");

  const [cups, setCups] = useState(1);
  const [person, setPerson] = useState(false);
  return (
    <div className="extra-demo">
      <ExperiencePreview focus={focus} onFocus={setFocus} />
      <div className="example-options">
        <button onClick={() => setCups((cups + 1) % 4)}>
          Copos no exemplo: {cups} ↻
        </button>
        <button onClick={() => setPerson(!person)}>
          {person ? "Bia · tom explicativo" : "Alex · tom direto"} ↻
        </button>
      </div>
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
      <div className="sample-reply" aria-live="polite">
        <p>
          {styles[tone].prefix}Confira o que já tem na cozinha antes de fazer
          sua lista de compras.{styles[tone].ending}
        </p>
      </div>
      <ChannelDemo />
    </div>
  );
}
