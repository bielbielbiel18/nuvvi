import {
  ShieldCheck,
  UserRound,
  Sprout,
  Clock,
  Droplet,
  Leaf,
  Footprints,
  MessageCircle,
  ListChecks,
} from "lucide-react";
import {
  Children,
  Fragment,
  isValidElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { api } from "../../api";
import { Check, Input, Multi, Select } from "../../components/Fields";
import {
  initial,
  days,
  goals,
  stepTitles,
  stepLabels,
  validateStep,
  hydrationQuestion,
  planningQuestion,
  clean,
  type Answers,
} from "./model";
import { Review } from "./Review";

function flattenQuestions(nodes: ReactNode): ReactNode[] {
  return Children.toArray(nodes).flatMap((node) => {
    if (
      isValidElement<{ children?: ReactNode; className?: string }>(node) &&
      (node.type === Fragment || node.props.className === "two-fields")
    )
      return flattenQuestions(node.props.children);
    return [node];
  });
}
function Questions({
  children,
  expanded,
  toggle,
}: {
  children: ReactNode;
  expanded: boolean;
  toggle: () => void;
}) {
  const [index, setIndex] = useState(0);
  const focus = useRef<HTMLDivElement>(null);
  const items = flattenQuestions(children);
  const notes = items.filter(
    (node) => isValidElement(node) && node.type === "p",
  );
  const fields = items.filter((node) => !notes.includes(node));
  const at = Math.min(index, fields.length - 1);
  useEffect(() => {
    if (index) focus.current?.focus();
  }, [index]);
  return (
    <>
      <div className="question-toolbar">
        <small>
          {expanded
            ? "Etapa completa"
            : `Pergunta ${at + 1} de ${fields.length}`}
        </small>
        <button
          type="button"
          className="text-link stage-toggle"
          onClick={toggle}
        >
          {expanded ? "Mostrar uma pergunta por vez" : "Ver etapa completa"}
        </button>
      </div>
      {expanded ? (
        <>
          {fields}
          {notes}
        </>
      ) : (
        <>
          <div
            ref={focus}
            tabIndex={-1}
            className="question-focus"
            role="group"
            aria-label={`Pergunta ${at + 1} de ${fields.length}`}
          >
            {fields[at]}
            {at === fields.length - 1 && notes}
          </div>
          {at > 0 && (
            <button
              type="button"
              className="text-link"
              onClick={() => setIndex(at - 1)}
            >
              Pergunta anterior
            </button>
          )}
          {at < fields.length - 1 && (
            <button
              type="button"
              data-next-question
              className="button"
              onClick={() => setIndex(at + 1)}
            >
              Próxima pergunta →
            </button>
          )}
        </>
      )}
    </>
  );
}

export default function Onboarding() {
  const [params] = useSearchParams(),
    editing = params.get("editar") === "1";
  const [p, setP] = useState<Answers>({ ...initial });
  const [step, setStep] = useState(0);
  const [expanded, setExpanded] = useState(editing);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(!editing);
  const [version, setVersion] = useState(1);
  const [reviewing, setReviewing] = useState(false);
  const key = useRef(crypto.randomUUID());
  const heading = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const set = <K extends keyof Answers>(k: K, v: Answers[K]) =>
    setP((prev) => ({ ...prev, [k]: v }));
  useEffect(() => {
    if (editing)
      api("/me/profile")
        .then((d) => {
          const renew = d.profile.text_version !== initial.text_version;
          setP({
            ...initial,
            ...d.profile,
            ...(renew
              ? {
                  privacy_consent: false,
                  synthetic: false,
                  text_version: initial.text_version,
                }
              : {}),
          });
          setVersion(d.version);
          setReviewing(renew);
          setStep(renew ? 0 : 8);
          setReady(true);
        })
        .catch((e) => setError(e.message));
  }, [editing]);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);
  useEffect(() => {
    setError("");
  }, [p]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  function fail(message: string) {
    setError(message);
    setTimeout(() => errorRef.current?.focus(), 0);
  }
  async function next() {
    const message = validateStep(step, p);
    if (message) {
      if (step > 0 && step < 8) setExpanded(true);
      fail(message);
      return;
    }
    setError("");
    if (step < 8) {
      setStep(reviewing ? 8 : step + 1);
      setReviewing(false);
      return;
    }
    for (let i = 0; i < 8; i++) {
      const message = validateStep(i, p);
      if (message) {
        setStep(i);
        fail(message);
        return;
      }
    }
    setBusy(true);
    try {
      await api(
        editing ? "/me/profile" : "/onboarding",
        editing ? "PATCH" : "POST",
        clean(p),
        editing
          ? { "If-Match": String(version) }
          : { "Idempotency-Key": key.current },
      );
      navigate("/pronto");
    } catch (e) {
      fail((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const multi = (k: keyof Answers, label: string, options: string[]) => (
    <Multi
      label={label}
      options={options}
      value={p[k] as string[]}
      onChange={(v) => setP((prev) => ({ ...prev, [k]: v }))}
    />
  );
  const input = (
    k: keyof Answers,
    label: string,
    type = "text",
    maxLength?: number,
    hint?: string,
  ) => (
    <Input
      label={label}
      value={p[k] as string}
      type={type}
      maxLength={maxLength}
      hint={hint}
      onChange={(v) => setP((prev) => ({ ...prev, [k]: v }))}
    />
  );
  const select = (k: keyof Answers, label: string, options: string[]) => (
    <Select
      label={label}
      options={options}
      value={p[k] as string}
      onChange={(v) => setP((prev) => ({ ...prev, [k]: v }))}
    />
  );
  const StepIcon = [
    ShieldCheck,
    UserRound,
    Sprout,
    Clock,
    Droplet,
    Leaf,
    Footprints,
    MessageCircle,
    ListChecks,
  ][step];
  return (
    <div className="onboarding-shell shell">
      <aside className="onboarding-aside">
        <div className="journey-heading">
          <img
            src="/the-icon/mascote-volume.png"
            alt=""
            width="76"
            height="76"
          />
          <h2>
            Seu perfil <br />
            Nuvvi
          </h2>
        </div>
        <ol>
          {stepLabels.map((label, i) => (
            <li
              key={label}
              className={step === i ? "current" : i < step ? "done" : ""}
              aria-current={step === i ? "step" : undefined}
            >
              <span>{i < step ? "✓" : String(i + 1).padStart(2, "0")}</span>
              {label}
            </li>
          ))}
        </ol>
      </aside>
      <div className="form-column">
        <form
          key={step}
          className="form-card vital-step"
          onSubmit={(e) => {
            e.preventDefault();
            const advance = e.currentTarget.querySelector<HTMLButtonElement>(
              "[data-next-question]",
            );
            if (advance) advance.click();
            else if (!busy && ready) void next();
          }}
        >
          <div className="journey-meta">
            <span>
              <StepIcon size={18} aria-hidden="true" />
              Etapa {step + 1} de {stepLabels.length} · {stepLabels[step]}
            </span>
            <span className="demo-label">Demonstração</span>
          </div>
          <progress
            value={step + 1}
            max={stepLabels.length}
            aria-label="Etapa do questionário"
          />
          <h1 tabIndex={-1} ref={heading}>
            {stepTitles[step]}
          </h1>
          <p className="form-intro">
            {
              [
                "Use apenas dados fictícios. Não inclua informações reais de saúde, peso ou altura.",
                "Escolha um apelido fictício e confira seu fuso horário.",
                "O que você gostaria de tornar mais simples?",
                "Esses horários ajudam a organizar suas preferências.",
                "Como é sua rotina de hidratação?",
                "O que combina com seu gosto e seu dia a dia?",
                "Conte como o movimento faz parte da sua rotina.",
                "Como você prefere que a Nuvvi converse com você?",
                "Revise suas escolhas. Você pode editar cada etapa antes de salvar.",
              ][step]
            }
          </p>
          {step === 0 && (
            <>
              <div className="privacy-details">
                <p>
                  <MessageCircle aria-hidden="true" />
                  <span>
                    <strong>Conversa simulada.</strong> Usamos regras, sem IA ou
                    WhatsApp. A Nuvvi não faz diagnósticos nem prescrições
                    nutricionais.
                  </span>
                </p>
                <p>
                  <ShieldCheck aria-hidden="true" />
                  <span>
                    <strong>Você decide quando salvar.</strong> O perfil só é
                    salvo neste servidor após a confirmação final. O banco local
                    não é criptografado.
                  </span>
                </p>
                <p>
                  <Clock aria-hidden="true" />
                  <span>
                    <strong>Sessão de até 24 horas.</strong> Você pode revisar,
                    exportar e excluir o perfil nesta sessão. Sem ela, não há
                    recuperação.
                  </span>
                </p>
              </div>
              <p className="privacy-links">
                Leia as minutas de{" "}
                <Link to="/privacidade" target="_blank">
                  privacidade
                </Link>{" "}
                e{" "}
                <Link to="/termos" target="_blank">
                  termos de uso
                </Link>
                , ainda sujeitas à revisão jurídica.
              </p>
              <Check
                label="Tenho 18 anos ou mais."
                error={!p.adult ? error : undefined}
                checked={p.adult}
                onChange={(v) => set("adult", v)}
              />
              <Check
                label="Li os avisos e aceito o armazenamento do perfil e dos registros diários fictícios para testar a Nuvvi, conforme a minuta de privacidade e os termos."
                error={p.adult && !p.privacy_consent ? error : undefined}
                checked={p.privacy_consent}
                onChange={(v) => set("privacy_consent", v)}
              />
            </>
          )}
          {step === 1 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              {input(
                "display_name",
                "Como podemos chamar você? (opcional)",
                "text",
                40,
                "Use um apelido fictício. Ele identifica seu perfil na demonstração.",
              )}
              {select("timezone", "Seu fuso horário", [
                "America/Sao_Paulo",
                "America/Manaus",
                "America/Rio_Branco",
                "America/Noronha",
                "Europe/Lisbon",
                "UTC",
              ])}
              <p className="hint">
                Usamos o fuso para interpretar os horários que você escolher.
                Sua elegibilidade 18+ já foi confirmada.
              </p>
            </Questions>
          )}
          {step === 2 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              <fieldset className="field choices">
                <legend>Seu objetivo principal</legend>
                <div className="options vertical">
                  {goals.map((g) => (
                    <label
                      className={
                        p.primary_goal === g ? "choice selected" : "choice"
                      }
                      key={g}
                    >
                      <input
                        type="radio"
                        name="goal"
                        aria-invalid={
                          error && !p.primary_goal ? true : undefined
                        }
                        aria-describedby={
                          error && !p.primary_goal ? "form-error" : undefined
                        }
                        checked={p.primary_goal === g}
                        onChange={() => set("primary_goal", g)}
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </fieldset>
              {p.primary_goal === "outro" &&
                input(
                  "other_goal",
                  "Qual é seu objetivo?",
                  "text",
                  120,
                  "Não inclua informações de saúde.",
                )}
              {multi(
                "secondary_goals",
                "Outros objetivos (opcional)",
                goals.filter((g) => g !== p.primary_goal && g !== "outro"),
              )}
            </Questions>
          )}
          {step === 3 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              {select("routine", "Como é o seu dia?", [
                "trabalho",
                "estudo",
                "casa",
                "mista",
              ])}
              <div className="two-fields">
                {input("wake_time", "Costuma acordar às", "time")}
                {input("sleep_time", "Costuma dormir às", "time")}
              </div>
              <Check
                label="Minha rotina tem horários irregulares."
                checked={p.irregular}
                onChange={(v) => set("irregular", v)}
              />
              <fieldset className="field">
                <legend>Horários de refeições (opcional)</legend>
                {p.meal_times.map((t, i) => (
                  <div className="time-row" key={i}>
                    <Input
                      type="time"
                      label={`Refeição ${i + 1}`}
                      value={t}
                      onChange={(v) =>
                        set(
                          "meal_times",
                          p.meal_times.map((x, j) => (j === i ? v : x)),
                        )
                      }
                    />
                    <button
                      type="button"
                      className="link-button"
                      onClick={() =>
                        set(
                          "meal_times",
                          p.meal_times.filter((_, j) => j !== i),
                        )
                      }
                      aria-label={`Remover refeição ${i + 1}`}
                    >
                      Remover
                    </button>
                  </div>
                ))}
                {p.meal_times.length < 6 && (
                  <button
                    type="button"
                    className="button secondary small"
                    onClick={() =>
                      set("meal_times", [...p.meal_times, "12:00"])
                    }
                  >
                    Adicionar horário
                  </button>
                )}
              </fieldset>
              {multi(
                "availability",
                "Quando tem mais disponibilidade? (opcional)",
                ["manhã", "tarde", "noite"],
              )}
              {multi("active_days", "Dias mais ativos (opcional)", days)}
            </Questions>
          )}
          {step === 4 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              {select("meals", "Quantidade usual de refeições", [
                "varia",
                "1",
                "2",
                "3",
                "4",
                "5+",
              ])}
              {multi(
                "forgotten_meals",
                "Quais refeições costuma esquecer? (opcional)",
                ["café da manhã", "almoço", "jantar", "lanches"],
              )}
              <div className="field">
                <label htmlFor="water">
                  Quantidade usual de água (opcional)
                </label>
                <small id="water-hint">
                  Em ml. 1 litro = 1.000 ml. Deixe vazio se não souber; não é
                  uma meta.
                </small>
                <input
                  id="water"
                  type="number"
                  min="0"
                  max="10000"
                  step="50"
                  aria-describedby="water-hint"
                  placeholder="Não sei / prefiro não responder"
                  value={p.water_ml ?? ""}
                  onChange={(e) =>
                    set(
                      "water_ml",
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                />
              </div>
              {multi("difficulties", "O que costuma dificultar? (opcional)", [
                "tempo",
                "preparo",
                "compras",
                "lembrar da água",
              ])}
              {hydrationQuestion(p) &&
                select(
                  "water_anchor",
                  "Quando seria mais fácil lembrar da água?",
                  [
                    "sem preferência",
                    "quando acordar",
                    "na pausa",
                    "nas refeições",
                  ],
                )}
              {planningQuestion(p) &&
                select("planning", "Quando prefere organizar o dia?", [
                  "sem preferência",
                  "na véspera",
                  "no mesmo dia",
                ])}
            </Questions>
          )}
          {step === 5 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              <p className="notice compact">
                Responda apenas sobre gostos pessoais, com dados fictícios. Não
                informe alergias, restrições médicas ou condições de saúde.
              </p>
              {input(
                "favorites",
                "Alimentos favoritos (opcional)",
                "text",
                160,
              )}
              {input(
                "avoided",
                "Alimentos evitados por gosto (opcional)",
                "text",
                160,
              )}
              {multi("equipment", "O que você tem à disposição? (opcional)", [
                "cozinha",
                "micro-ondas",
                "air fryer",
              ])}
              {p.equipment.length > 0 &&
                select("prep_time", "Tempo disponível para preparar", [
                  "prefiro não responder",
                  "até 15 min",
                  "15 a 30 min",
                  "mais de 30 min",
                ])}
              {select("budget", "Faixa de orçamento (opcional)", [
                "prefiro não responder",
                "econômico",
                "intermediário",
                "flexível",
              ])}
              {select("packed_meals", "Gosta de levar marmitas?", [
                "prefiro não responder",
                "sim",
                "não",
                "às vezes",
              ])}
              {select("eat_out", "Costuma comer fora?", [
                "prefiro não responder",
                "sim",
                "não",
                "às vezes",
              ])}
            </Questions>
          )}
          {step === 6 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              <Check
                label="Pratico alguma atividade física."
                checked={p.exercise}
                onChange={(v) => set("exercise", v)}
              />
              {p.exercise ? (
                <>
                  {input(
                    "activity",
                    "Modalidade (opcional)",
                    "text",
                    80,
                    "Use apenas um exemplo fictício, como caminhada.",
                  )}
                  {multi("activity_days", "Dias da atividade (opcional)", days)}
                  {input("activity_time", "Horário aproximado", "time")}
                </>
              ) : (
                <div className="notice">
                  <h3>Tudo bem, cada pessoa tem seu ritmo.</h3>
                  <p>
                    Podemos continuar sem informações sobre atividade física.
                  </p>
                </div>
              )}
              <p className="hint">
                Essas escolhas servem apenas para organizar a rotina. Não
                geramos orientações clínicas de treino ou alimentação.
              </p>
            </Questions>
          )}
          {step === 7 && (
            <Questions
              expanded={expanded}
              toggle={() => setExpanded(!expanded)}
            >
              {select("tone", "Tom da conversa", [
                "leve",
                "direto",
                "motivacional",
                "explicativo",
                "técnico",
              ])}
              {select("response_length", "Tamanho das mensagens", [
                "curto",
                "médio",
              ])}
              <fieldset className="field choices">
                <legend>Lembretes futuros</legend>
                <label className={!p.reminders ? "choice selected" : "choice"}>
                  <input
                    type="radio"
                    name="reminders"
                    checked={!p.reminders}
                    onChange={() => set("reminders", false)}
                  />
                  Não quero lembretes
                </label>
                <label className={p.reminders ? "choice selected" : "choice"}>
                  <input
                    type="radio"
                    name="reminders"
                    checked={p.reminders}
                    onChange={() => set("reminders", true)}
                  />
                  Quero configurar uma preferência
                </label>
              </fieldset>
              {p.reminders && (
                <>
                  {select("frequency", "Frequência desejada", [
                    "1 vez ao dia",
                    "2 vezes ao dia",
                  ])}
                  {multi("reminder_types", "Tipos de lembrete", [
                    "água",
                    "refeições",
                    "check-in",
                  ])}
                  {multi("reminder_days", "Dias dos lembretes", days)}
                  <div className="two-fields">
                    {input("quiet_start", "Silêncio começa às", "time")}
                    {input("quiet_end", "Silêncio termina às", "time")}
                  </div>
                  <Check
                    label="Aceito registrar minha preferência por lembretes futuros. Posso cancelar editando meu perfil."
                    error={!p.reminder_consent ? error : undefined}
                    checked={p.reminder_consent}
                    onChange={(v) => set("reminder_consent", v)}
                  />
                </>
              )}
              <p className="notice compact">
                Nenhum lembrete será enviado nesta versão. Disponibilidade,
                consentimento operacional e custos do canal oficial serão
                avaliados antes da ativação.
              </p>
            </Questions>
          )}
          {step === 8 && (
            <>
              <div className="agent-summary">
                <span className="eyebrow">SEU ESTILO DE CONVERSA</span>
                <h3>
                  Tom {p.tone}. Mensagens de tamanho {p.response_length}.
                </h3>
                <p>
                  Foco em {p.primary_goal}.{" "}
                  {p.reminders
                    ? "Preferências de lembretes registradas; envio desativado."
                    : "Sem lembretes."}
                </p>
              </div>
              <Review
                data={clean(p)}
                onEdit={(i) => {
                  setReviewing(true);
                  setStep(i);
                }}
              />
              <Check
                label="Confirmo que usei apenas dados fictícios e desejo salvar este perfil de demonstração."
                error={!p.synthetic ? error : undefined}
                checked={p.synthetic}
                onChange={(v) => set("synthetic", v)}
              />
            </>
          )}
          {error && (
            <div
              className="error"
              role="alert"
              tabIndex={-1}
              ref={errorRef}
              id="form-error"
            >
              {error}
            </div>
          )}
          {!ready && !error && <p role="status">Carregando seu perfil…</p>}
          {busy && (
            <div className="vital-processing" role="status">
              <div>
                <strong>Preparando sua Nuvvi...</strong>
                <p>Salvando o perfil e suas preferências.</p>
              </div>
            </div>
          )}
          <div className="form-actions">
            {step === 0 && (
              <Link className="text-link decline" to="/">
                Não aceitar e voltar ao início
              </Link>
            )}
            {step > 0 && (
              <button
                className="button secondary"
                type="button"
                disabled={busy}
                onClick={() => {
                  setError("");
                  setStep(step - 1);
                }}
              >
                Voltar
              </button>
            )}
            <button className="button" type="submit" disabled={busy || !ready}>
              {busy
                ? "Salvando…"
                : step === 8
                  ? editing
                    ? "Salvar alterações"
                    : "Confirmar e criar perfil"
                  : reviewing
                    ? "Voltar à revisão"
                    : "Continuar"}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </div>
          {step > 0 && (
            <p className="form-footnote">
              {step > 2 && step < 7
                ? "Campos opcionais podem ficar em branco. "
                : ""}
              Use dados fictícios. Ao sair ou recarregar, você perde as
              alterações não salvas.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
