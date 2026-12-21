import { hydrationQuestion, planningQuestion, type Answers } from "./model";
const show = (v: unknown): string =>
  Array.isArray(v)
    ? v.join(", ") || "Não informado"
    : v === null || v === ""
      ? "Não informado"
      : typeof v === "boolean"
        ? v
          ? "Sim"
          : "Não"
        : String(v);
export function Review({
  data: p,
  onEdit,
}: {
  data: Answers;
  onEdit?: (step: number) => void;
}) {
  const groups: [string, number, Record<string, unknown>][] = [
    ["Sobre você", 1, { Apelido: p.display_name, Fuso: p.timezone }],
    [
      "Objetivos",
      2,
      {
        Principal: p.primary_goal,
        Secundários: p.secondary_goals,
        Outro: p.other_goal,
      },
    ],
    [
      "Rotina",
      3,
      {
        Contexto: p.routine,
        Acordar: p.wake_time,
        Dormir: p.sleep_time,
        Irregular: p.irregular,
        Refeições: p.meal_times,
        Disponibilidade: p.availability,
        "Dias ativos": p.active_days,
      },
    ],
    [
      "Hábitos",
      4,
      {
        "Refeições por dia": p.meals,
        "Costuma esquecer": p.forgotten_meals,
        "Água usual (ml)": p.water_ml,
        Dificuldades: p.difficulties,
        ...(hydrationQuestion(p) ? { "Lembrar da água": p.water_anchor } : {}),
        ...(planningQuestion(p) ? { Planejamento: p.planning } : {}),
      },
    ],
    [
      "Preferências",
      5,
      {
        Favoritos: p.favorites,
        "Evitados por preferência": p.avoided,
        Equipamentos: p.equipment,
        "Tempo de preparo": p.prep_time,
        Orçamento: p.budget,
        Marmitas: p.packed_meals,
        "Comer fora": p.eat_out,
      },
    ],
    [
      "Movimento",
      6,
      {
        "Pratica atividade": p.exercise,
        ...(p.exercise
          ? {
              Modalidade: p.activity,
              Dias: p.activity_days,
              Horário: p.activity_time,
            }
          : {}),
      },
    ],
    [
      "Comunicação",
      7,
      {
        Tom: p.tone,
        Mensagens: p.response_length,
        "Deseja lembretes futuros": p.reminders,
        ...(p.reminders
          ? {
              Tipos: p.reminder_types,
              Dias: p.reminder_days,
              Frequência: p.frequency,
              Silêncio: `${p.quiet_start} às ${p.quiet_end}`,
            }
          : {}),
      },
    ],
  ];
  return (
    <div className="review">
      {groups.map(([title, step, values]) => (
        <section key={title}>
          <div className="review-title">
            <h3>{title}</h3>
            {onEdit && (
              <button
                type="button"
                className="link-button"
                onClick={() => onEdit(step)}
                aria-label={`Editar ${title}`}
              >
                Editar
              </button>
            )}
          </div>
          <dl>
            {Object.entries(values).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{show(v)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
