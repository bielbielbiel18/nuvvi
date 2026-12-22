import { ProviderTests } from "../components/ProviderTests";
import { Journal, type Plan } from "../features/journal/Journal";
import { Transfer } from "../features/journal/Transfer";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { Review } from "../features/onboarding/Review";
import { initial, type Answers } from "../features/onboarding/model";
export default function Complete() {
  const [data, setData] = useState<{
      profile: Answers;
      agent: { plan: Plan };
      version: number;
    } | null>(null),
    [error, setError] = useState(""),
    [status, setStatus] = useState("not_started"),
    [token, setToken] = useState(""),
    [busy, setBusy] = useState(false),
    [messages, setMessages] = useState<{ role: string; text: string }[]>([]),
    [chat, setChat] = useState(false),
    [confirmDelete, setConfirmDelete] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    Promise.all([api("/me/profile"), api("/me/link-status")])
      .then(([d, s]) => {
        setData(d);
        setStatus(s.status);
      })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(() => {
    if (status !== "pending") return;
    const timer = setInterval(() => {
      api("/me/link-status")
        .then((s) => setStatus(s.status))
        .catch(() => {});
    }, 15000);
    return () => clearInterval(timer);
  }, [status]);
  async function action(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="shell complete-page">
      {!data ? (
        <div className="form-card">
          <h1>Seu perfil de demonstração</h1>
          {error ? (
            <>
              <p role="alert" className="error">
                {error}
              </p>
              <Link className="button" to="/comecar">
                Começar demonstração
              </Link>
              <Transfer receive />
            </>
          ) : (
            <p role="status">Conferindo seu perfil salvo…</p>
          )}
        </div>
      ) : (
        <>
          {data.profile.text_version === initial.text_version ? (
            <Journal
              profile={data.profile}
              plan={data.agent.plan}
              version={data.version}
            />
          ) : (
            <section className="form-card">
              <h1>Atualizamos a demonstração</h1>
              <p>
                Para usar o diário e a transferência, revise os novos avisos em
                Editar meu perfil. Você ainda pode exportar ou excluir seu
                perfil.
              </p>
            </section>
          )}
          <div className="complete-grid">
            <section className="form-card">
              <span className="eyebrow">DO SEU JEITO</span>
              <h2>
                Uma conversa com
                <br />o seu ritmo.
              </h2>
              <div className="preference-tags">
                <span>Tom {data.profile.tone}</span>
                <span>Mensagens: {data.profile.response_length}</span>
                <span>{data.profile.primary_goal}</span>
              </div>
              <p>
                {data.profile.reminders
                  ? "Preferências de lembretes salvas. Nenhum envio ativo."
                  : "Sem lembretes, conforme sua escolha."}
              </p>
              <Link className="button secondary" to="/comecar?editar=1">
                Editar meu perfil ↗
              </Link>
              <details className="saved-review">
                <summary>Ver todas as minhas escolhas</summary>
                <Review data={data.profile} />
              </details>
            </section>
            <section className="form-card conversation-panel">
              <span className="pill">DEMONSTRAÇÃO · SEM ENVIO EXTERNO</span>
              <h2>Vamos experimentar?</h2>
              <p>
                Simule a vinculação e uma conversa aqui no site. Nenhuma conta
                de WhatsApp é usada.
              </p>
              <p className="link-status" role="status">
                {
                  (
                    {
                      not_started: "A simulação ainda não foi vinculada.",
                      pending:
                        "Código de demonstração pronto. Válido por 10 minutos.",
                      expired: "O código expirou. Gere outro para continuar.",
                      linked:
                        "Vinculação simulada concluída. WhatsApp real não conectado.",
                    } as Record<string, string>
                  )[status]
                }
              </p>
              {status !== "linked" && (
                <div className="actions">
                  <button
                    className="button"
                    disabled={busy}
                    onClick={() =>
                      void action(async () => {
                        const d = await api("/me/activation-token", "POST");
                        setToken(d.token);
                        setStatus("pending");
                      })
                    }
                  >
                    {status === "pending" || status === "expired"
                      ? "Gerar novo código"
                      : "Começar pelo WhatsApp · simulação"}
                  </button>
                  {status === "pending" && token && (
                    <button
                      className="button secondary"
                      disabled={busy}
                      onClick={() =>
                        void action(async () => {
                          const d = await api("/demo/link", "POST", { token });
                          setToken("");
                          setStatus(d.status);
                        })
                      }
                    >
                      Confirmar vínculo simulado
                    </button>
                  )}
                </div>
              )}
              {status === "linked" && !chat && (
                <button className="button" onClick={() => setChat(true)}>
                  Simular conversa →
                </button>
              )}
              {chat && (
                <div className="live-chat">
                  <div
                    role="log"
                    aria-live="polite"
                    aria-label="Conversa simulada"
                  >
                    <p className="bubble">
                      Olá! Escolha um tema para testar seu estilo de conversa.
                      As respostas são geradas por regras.
                    </p>
                    {messages.map((m, i) => (
                      <p
                        key={i}
                        className={`bubble ${m.role === "user" ? "user" : ""}`}
                      >
                        {m.text}
                      </p>
                    ))}
                  </div>
                  <div className="chat-topics">
                    {["organização", "hidratação", "como funciona"].map(
                      (topic) => (
                        <button
                          key={topic}
                          className="button secondary small"
                          disabled={busy}
                          onClick={() =>
                            void action(async () => {
                              const result = await api("/demo/chat", "POST", {
                                topic,
                              });
                              setMessages((m) => [
                                ...m.slice(-10),
                                { role: "user", text: topic },
                                { role: "assistant", text: result.reply },
                              ]);
                            })
                          }
                        >
                          {topic}
                        </button>
                      ),
                    )}
                  </div>
                  <small>
                    A conversa não é armazenada e não substitui orientação
                    profissional.
                  </small>
                </div>
              )}
            </section>
          </div>
          <ProviderTests />
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {data.profile.text_version === initial.text_version && <Transfer />}
          <section className="data-controls">
            <div>
              <h3>Seu perfil é seu.</h3>
              <p>Exporte as escolhas ou exclua o perfil e revogue a sessão.</p>
            </div>
            <div className="actions">
              <button
                className="button secondary"
                disabled={busy}
                onClick={() =>
                  void action(async () => {
                    const d = await api("/me/data");
                    const url = URL.createObjectURL(
                      new Blob([JSON.stringify(d, null, 2)], {
                        type: "application/json",
                      }),
                    );
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "nuvvi-demo.json";
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                  })
                }
              >
                Exportar dados
              </button>
              <button
                className="link-button danger"
                onClick={() => setConfirmDelete(true)}
              >
                Excluir perfil
              </button>
            </div>
            {confirmDelete && (
              <div className="delete-confirm" role="alert">
                <p>
                  Excluir definitivamente este perfil local? A sessão e os
                  códigos serão revogados. Esta ação não pode ser desfeita.
                </p>
                <button
                  className="button danger-bg"
                  disabled={busy}
                  onClick={() =>
                    void action(async () => {
                      await api("/me/data", "DELETE");
                      navigate("/");
                    })
                  }
                >
                  Confirmar exclusão
                </button>
                <button
                  className="button secondary"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancelar
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
