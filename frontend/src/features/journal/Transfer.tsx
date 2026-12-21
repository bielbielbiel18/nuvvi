import { useEffect, useState } from "react";
import { api } from "../../api";

export function Transfer({ receive = false }: { receive?: boolean }) {
  const [code, setCode] = useState("");
  const [until, setUntil] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!until) return;
    const timer = window.setTimeout(
      () => {
        setCode("");
        setUntil(0);
      },
      Math.max(0, until * 1000 - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [until]);
  async function submit() {
    setError("");
    setBusy(true);
    try {
      if (receive) {
        await api("/transfer", "POST", { code: code.trim() });
        window.location.reload();
        return;
      }
      if (code) {
        await api("/me/transfer", "DELETE");
        setUntil(0);
        setCode("");
      } else {
        const data = await api<{ code: string; expires_at: number }>(
          "/me/transfer",
          "POST",
        );
        setCode(data.code);
        setUntil(data.expires_at);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <details className="transfer">
      <summary>
        {receive
          ? "Tenho um código de transferência"
          : "Continuar em outro navegador"}
      </summary>
      <p>
        {receive
          ? "Cole o código gerado em Meu perfil no outro navegador."
          : "No outro navegador, abra Meu perfil neste mesmo site e escolha Tenho um código de transferência."}{" "}
        O código dá acesso ao perfil por uma única transferência. Vale até 10
        minutos. A troca encerra a sessão anterior e mantém o vencimento
        original.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {receive ? (
          <label>
            Código de transferência
            <input
              required
              autoComplete="off"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </label>
        ) : (
          code && (
            <label>
              Copie o código em privado
              <input
                readOnly
                autoComplete="off"
                onFocus={(e) => e.target.select()}
                value={code}
              />
            </label>
          )
        )}
        <button type="submit" disabled={busy} className="button secondary">
          {receive
            ? "Transferir perfil"
            : code
              ? "Revogar código"
              : "Gerar código de transferência"}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
    </details>
  );
}
