import { useEffect, useState } from "react";
import { api } from "../api";

type Providers = { gemini: boolean; whatsapp: boolean; linked: boolean };
type Suggestion = { reply: string; source: "gemini" | "rules" };
export function ProviderTests() {
  const [state, setState] = useState<Providers>();
  const [result, setResult] = useState<Suggestion>();
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [allowGoogle, approveGoogle] = useState(false);
  const [useGemini, setUseGemini] = useState(false);
  const [allowMeta, approveMeta] = useState(false);
  useEffect(() => {
    let active = true;
    const refresh = () =>
      api<Providers>("/me/providers")
        .then((s) => {
          if (active) {
            setState(s);
            if (s.linked) setLink("");
          }
        })
        .catch(() => {
          if (active && link)
            setError(
              "Não foi possível confirmar o vínculo. Consulte o estado novamente.",
            );
        });
    void refresh();
    const id = link ? window.setInterval(refresh, 10000) : undefined;
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [link]);
  if (!state || (!state.gemini && !state.whatsapp)) return null;
  async function run(request: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await request();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="form-card provider-tests" aria-label="Testes externos">
      <h2>Testes externos</h2>
      <p>
        São opcionais. Use somente o perfil fictício. A simulação acima continua
        disponível sem conexão externa.
      </p>
      {state.gemini && (
        <div>
          <h3>Gemini</h3>
          <label className="check">
            <input
              type="checkbox"
              checked={allowGoogle}
              onChange={(e) => approveGoogle(e.target.checked)}
            />
            <span>
              Autorizo enviar ao Google o tema, o objetivo principal, o tom, o
              tamanho de resposta e a indicação de horários flexíveis do perfil
              fictício. O Google pode usar esses dados para melhorar seus
              serviços.
            </span>
          </label>
          <div className="actions">
            {(["organização", "hidratação"] as const).map((topic) => (
              <button
                type="button"
                key={topic}
                className="button secondary"
                disabled={!allowGoogle || busy}
                onClick={() =>
                  void run(async () => {
                    setResult(undefined);
                    setResult(
                      await api<Suggestion>("/me/gemini", "POST", {
                        topic,
                        consent: true,
                      }),
                    );
                  })
                }
              >
                Testar {topic}
              </button>
            ))}
          </div>
          {result && (
            <p role="status">
              <strong>
                {result.source === "gemini"
                  ? "Sugestão selecionada pelo Gemini."
                  : "Gemini indisponível. Resposta por regras locais."}
              </strong>{" "}
              {result.reply}
            </p>
          )}
        </div>
      )}
      {state.whatsapp && (
        <div>
          <h3>WhatsApp de teste</h3>
          {state.linked ? (
            <p role="status">
              Número de teste conectado. Envie água ou rotina. Para desconectar,
              envie sair ou use o botão abaixo.
            </p>
          ) : (
            <>
              <p>
                O código vale por até dez minutos. Apenas o número de teste
                autorizado pode ativá-lo. Confirme o envio no WhatsApp.
              </p>
              {!link && (
                <label className="check">
                  <input
                    type="checkbox"
                    checked={allowMeta}
                    onChange={(e) => approveMeta(e.target.checked)}
                  />
                  <span>
                    Autorizo o vínculo de teste e as respostas pela Meta, que
                    processa o telefone e as mensagens. Não vou enviar dados
                    pessoais ou de saúde.
                  </span>
                </label>
              )}
              {state.gemini && !link && (
                <label className="check">
                  <input
                    type="checkbox"
                    checked={useGemini}
                    onChange={(e) => setUseGemini(e.target.checked)}
                  />
                  <span>
                    Também autorizo o Google a selecionar sugestões no WhatsApp
                    com as categorias fictícias descritas acima.
                  </span>
                </label>
              )}
              {link && (
                <a
                  href={link}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="button"
                >
                  Continuar pelo WhatsApp
                </a>
              )}
              <button
                type="button"
                className="button secondary"
                disabled={busy || (!allowMeta && !link)}
                onClick={() =>
                  void run(async () => {
                    const issued = await api<{ url: string }>(
                      "/me/whatsapp",
                      "POST",
                      { consent: true, use_gemini: useGemini },
                    );
                    setLink(issued.url);
                  })
                }
              >
                {link ? "Renovar código de teste" : "Gerar código de teste"}
              </button>
            </>
          )}
          {(link || state.linked) && (
            <button
              type="button"
              disabled={busy}
              className="link-button"
              onClick={() =>
                void run(async () => {
                  await api("/me/whatsapp", "DELETE");
                  setState({ ...state, linked: false });
                  setLink("");
                  approveMeta(false);
                  setUseGemini(false);
                })
              }
            >
              {state.linked
                ? "Desconectar WhatsApp"
                : "Cancelar código de teste"}
            </button>
          )}
        </div>
      )}
      {busy && <p role="status">Aguardando confirmação…</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
