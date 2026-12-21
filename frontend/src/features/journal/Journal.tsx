import { useEffect, useState } from "react";
import { Check, Droplets, Utensils, Plus, Minus } from "lucide-react";
import { api } from "../../api";
import type { Answers } from "../onboarding/model";
import "./journal.css";

export type Plan = { habit: string; rhythm: string; ideas: string[] };
type Entry = {
  day: string;
  water: number;
  meals: number;
  done: boolean;
  revision: number;
  habit: string;
};
type Week = { days: string[]; entries: Entry[]; version: number };
const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("pt-BR", { ...options, timeZone: "UTC" }).format(
    new Date(day + "T12:00Z"),
  );

export function Journal({
  profile,
  plan,
  version,
}: {
  profile: Answers;
  plan: Plan;
  version: number;
}) {
  const [week, setWeek] = useState<Week>();
  const [chosen, choose] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    api<Week>("/me/journal")
      .then((w) => {
        if (!active) return;
        if (w.version !== version)
          throw Error("Seu perfil mudou. Recarregue a página.");
        setWeek(w);
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, [version]);
  const day = chosen || week?.days[6] || "";
  const entry = week?.entries.find((e) => e.day === day) ?? {
    day,
    water: 0,
    meals: 0,
    done: false,
    revision: 0,
    habit: plan.habit,
  };
  const total =
    week?.days.filter((d) => week.entries.some((e) => e.day === d && e.done))
      .length ?? 0;
  async function save(
    change: Partial<Pick<Entry, "water" | "meals" | "done">>,
  ) {
    if (busy || !week) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await api<Entry>("/me/journal", "PATCH", {
        day,
        version,
        revision: entry.revision,
        meals: entry.meals,
        water: entry.water,
        done: entry.done,
        ...change,
      });
      setWeek({
        ...week,
        entries: [...week.entries.filter((e) => e.day !== day), saved],
      });
      setNotice("Registro salvo.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function counter(
    key: "water" | "meals",
    title: string,
    amount: number,
    max: number,
  ) {
    const unit = key === "water" ? " ml" : " refeição";
    return (
      <div className="day-counter">
        <div>
          {key === "water" ? <Droplets /> : <Utensils />}
          <span>{title}</span>
        </div>
        <div>
          <button
            type="button"
            aria-label={"Remover " + amount + unit}
            disabled={busy || entry[key] < amount}
            onClick={() => void save({ [key]: entry[key] - amount })}
          >
            <Minus />
          </button>
          <output aria-label={title}>
            {entry[key]}
            {key === "water" ? " ml" : ""}
          </output>
          <button
            type="button"
            aria-label={"Adicionar " + amount + unit}
            disabled={busy || entry[key] + amount > max}
            onClick={() => void save({ [key]: entry[key] + amount })}
          >
            <Plus />
          </button>
        </div>
      </div>
    );
  }
  return (
    <section className="journal" aria-label="Diário de demonstração">
      <div className="day-plan">
        <div className="plan-heading">
          <img
            src="/the-icon/mascote-volume.png"
            width="88"
            height="88"
            alt=""
          />
          <span>Perfil de demonstração</span>
        </div>
        <h1>Sua Nuvvi está pronta!</h1>
        <p>
          {profile.display_name ? profile.display_name + ", suas" : "Suas"}{" "}
          escolhas mostram que você quer{" "}
          {profile.primary_goal === "outro"
            ? profile.other_goal
            : profile.primary_goal}
          .
        </p>
        <strong>{plan.rhythm}</strong>
        {plan.ideas.length > 0 && (
          <div className="ideas">
            <h2>Para experimentar</h2>
            {plan.ideas.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        )}
      </div>
      <div className="week">
        <div className="week-head">
          <h2>Meu diário</h2>
          <span>{total}/7 dias concluídos</span>
        </div>
        {week ? (
          <>
            <div
              role="group"
              aria-label="Últimos sete dias"
              className="week-days"
            >
              {week.days.map((d, i) => {
                const done = week.entries.some((e) => e.day === d && e.done);
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={d === day}
                    aria-label={
                      format(d, { dateStyle: "full" }) +
                      (done ? ", hábito concluído" : "")
                    }
                    disabled={busy}
                    onClick={() => {
                      choose(d);
                      setNotice("");
                      setError("");
                    }}
                  >
                    <span>
                      {i === 6
                        ? "Hoje"
                        : format(d, { weekday: "short" }).replace(".", "")}
                    </span>
                    <b>{d.slice(-2)}</b>
                    {done ? <Check aria-hidden /> : <i />}
                  </button>
                );
              })}
            </div>
            <h3>
              {format(day, { day: "numeric", month: "long" })} ·{" "}
              {profile.timezone.split("/").pop()?.replaceAll("_", " ")}
            </h3>
            <button
              className="habit"
              type="button"
              aria-pressed={entry.done}
              disabled={busy}
              onClick={() => void save({ done: !entry.done })}
            >
              <span>{entry.done && <Check aria-hidden />}</span>
              {entry.habit}
            </button>
            {counter("water", "Água", 250, 10000)}
            {counter("meals", "Refeições", 1, 30)}
            <p className="journal-note">
              Use dados fictícios. Cada toque salva a alteração. A água é
              registrada em porções de 250 ml, sem meta de consumo.
            </p>
            <span role="status">{busy ? "Salvando…" : notice}</span>
          </>
        ) : (
          !error && <p role="status">Abrindo seu diário…</p>
        )}
        {error && (
          <p role="alert" className="error">
            {error}{" "}
            <button
              className="link-button"
              onClick={() => window.location.reload()}
            >
              Recarregar painel
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
