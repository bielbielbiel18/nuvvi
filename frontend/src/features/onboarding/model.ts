export const goals = [
  "organizar refeições",
  "beber água",
  "aprender sobre alimentação",
  "planejar a rotina",
  "ter mais constância",
  "outro",
];
export const days = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
export const initial = {
  privacy_consent: false,
  adult: false,
  synthetic: false,
  text_version: "2026-12-v2",
  display_name: "",
  timezone: "America/Sao_Paulo",
  primary_goal: "",
  secondary_goals: [] as string[],
  other_goal: "",
  routine: "mista",
  wake_time: "07:00",
  sleep_time: "23:00",
  irregular: false,
  meal_times: [] as string[],
  availability: [] as string[],
  active_days: [] as string[],
  meals: "varia",
  forgotten_meals: [] as string[],
  water_ml: null as number | null,
  difficulties: [] as string[],
  water_anchor: "sem preferência",
  planning: "sem preferência",
  favorites: "",
  avoided: "",
  equipment: [] as string[],
  prep_time: "prefiro não responder",
  budget: "prefiro não responder",
  packed_meals: "prefiro não responder",
  eat_out: "prefiro não responder",
  exercise: false,
  activity: "",
  activity_days: [] as string[],
  activity_time: "18:00",
  tone: "leve",
  response_length: "curto",
  reminders: false,
  reminder_consent: false,
  frequency: "1 vez ao dia",
  reminder_types: [] as string[],
  reminder_days: [] as string[],
  quiet_start: "21:00",
  quiet_end: "08:00",
};
export type Answers = typeof initial;
export const stepTitles = [
  "Antes de começar",
  "Sobre você",
  "Seus objetivos",
  "Sua rotina",
  "Seus hábitos",
  "Suas preferências",
  "Movimento",
  "Nossa conversa",
  "Tudo do seu jeito",
];
export const stepLabels = [
  "Privacidade",
  "Sobre você",
  "Objetivos",
  "Rotina",
  "Hábitos",
  "Preferências",
  "Movimento",
  "Comunicação",
  "Revisão",
];
export function validateStep(step: number, p: Answers): string {
  if (step === 0 && !p.adult)
    return "Esta demonstração é apenas para pessoas com 18 anos ou mais.";
  if (step === 0 && !p.privacy_consent)
    return "Para continuar, aceite o uso dos dados fictícios. Se preferir, volte ao início.";
  if (step === 1) {
    try {
      new Intl.DateTimeFormat("pt-BR", { timeZone: p.timezone });
    } catch {
      return "Escolha um fuso horário válido.";
    }
  }
  if (step === 2 && !p.primary_goal) return "Escolha seu objetivo principal.";
  if (step === 2 && p.primary_goal === "outro" && !p.other_goal.trim())
    return "Conte seu objetivo, sem informações de saúde.";
  if (
    step === 7 &&
    p.reminders &&
    (!p.reminder_consent || !p.reminder_days.length || !p.reminder_types.length)
  )
    return "Escolha os dias e tipos e confirme a preferência por lembretes.";
  if (step === 8 && !p.synthetic)
    return "Confirme que você usou apenas dados fictícios.";
  return "";
}
export function hydrationQuestion(p: Answers) {
  return (
    [p.primary_goal, ...p.secondary_goals].includes("beber água") ||
    p.difficulties.includes("lembrar da água")
  );
}
export function planningQuestion(p: Answers) {
  return (
    p.irregular ||
    p.difficulties.includes("tempo") ||
    [p.primary_goal, ...p.secondary_goals].includes("planejar a rotina")
  );
}
export function clean(p: Answers): Answers {
  return {
    ...p,
    other_goal: p.primary_goal === "outro" ? p.other_goal : "",
    water_anchor: hydrationQuestion(p) ? p.water_anchor : initial.water_anchor,
    planning: planningQuestion(p) ? p.planning : initial.planning,
    prep_time: p.equipment.length ? p.prep_time : initial.prep_time,
    secondary_goals: p.secondary_goals.filter((v) => v !== p.primary_goal),
    ...(p.exercise ? {} : { activity: "", activity_days: [] }),
    ...(p.reminders
      ? {}
      : { reminder_consent: false, reminder_types: [], reminder_days: [] }),
  };
}
