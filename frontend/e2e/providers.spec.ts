import { test, expect } from "@playwright/test";
test("testes externos têm aceite próprio e mostram a origem da resposta", async ({
  page,
  baseURL,
}) => {
  const csrf = (await (await page.request.get("/api/session")).json()).csrf;
  const created = await page.request.post("/api/onboarding", {
    headers: {
      Origin: new URL(baseURL!).origin,
      "X-CSRF-Token": csrf,
      "Idempotency-Key": "integration-ui-0001",
    },
    data: {
      adult: true,
      synthetic: true,
      privacy_consent: true,
      primary_goal: "beber água",
    },
  });
  expect(created.status()).toBe(201);
  await page.goto("/pronto");
  await expect(page.getByText("Meu diário")).toBeVisible();
  await expect(page.getByText("Testes externos")).toHaveCount(0);
  await page.route("**/api/me/providers", (r) =>
    r.fulfill({ json: { gemini: true, whatsapp: true, linked: false } }),
  );
  await page.route("**/api/me/gemini", (r) =>
    r.fulfill({ json: { source: "rules", reply: "Resposta de teste." } }),
  );
  await page.route("**/api/me/whatsapp", (r) =>
    r.fulfill({
      json: { url: "https://wa.me/15550101010?text=NUVVI%20sample" },
    }),
  );
  await page.setViewportSize({ width: 360, height: 900 });
  await page.reload();
  const btn = (name: string) => page.getByRole("button", { name, exact: true });
  await expect(btn("Testar organização")).toBeDisabled();
  await page.getByLabel("Autorizo enviar ao Google").check();
  await btn("Testar organização").click();
  await expect(page.getByText(/Gemini indisponível/)).toBeVisible();
  await expect(btn("Gerar código de teste")).toBeDisabled();
  await page.getByLabel("Autorizo o vínculo").check();
  const request = page.waitForRequest("**/api/me/whatsapp");
  await btn("Gerar código de teste").click();
  expect((await request).postDataJSON()).toEqual({
    consent: true,
    use_gemini: false,
  });
  await expect(
    page.getByRole("link", { name: "Continuar pelo WhatsApp" }),
  ).toHaveAttribute("href", /^https:\/\/wa.me\//);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await btn("Cancelar código de teste").click();
  await expect(
    page.getByRole("link", { name: "Continuar pelo WhatsApp" }),
  ).toHaveCount(0);
  await btn("Excluir perfil").click();
  await btn("Confirmar exclusão").click();
  await expect(page).toHaveURL("/");
});
