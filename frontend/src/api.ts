let csrf = "";
let sessionPromise: Promise<void> | null = null;
export async function initSession() {
  if (!sessionPromise)
    sessionPromise = fetch("/api/session", { credentials: "same-origin" })
      .then(async (r) => {
        if (!r.ok)
          throw Error(
            "Não foi possível iniciar a sessão. Verifique se o servidor está disponível.",
          );
        csrf = (await r.json()).csrf;
      })
      .finally(() => {
        sessionPromise = null;
      });
  return sessionPromise;
}
export async function api<T = any>(
  path: string,
  method = "GET",
  body?: unknown,
  headers: Record<string, string> = {},
): Promise<T> {
  if (!csrf) await initSession();
  const response = await fetch("/api" + path, {
    method,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrf,
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw Error(data.detail || "Não foi possível concluir. Tente novamente.");
  }
  return response.status === 204 ? (undefined as T) : response.json();
}
