import { test, expect } from "@playwright/test";
test("diário, calendário e transferência entre navegadores", async ({
  page,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  const csrf = (await (await page.request.get("/api/session")).json()).csrf;
  const created = await page.request.post("/api/onboarding", {
    headers: {
      Origin: new URL(baseURL!).origin,
      "X-CSRF-Token": csrf,
      "Idempotency-Key": "journal-test-0000001",
    },
    data: {
      adult: true,
      synthetic: true,
      privacy_consent: true,
      display_name: "Bia fictícia",
      primary_goal: "beber água",
      water_anchor: "na pausa",
      irregular: true,
    },
  });
  expect(created.status()).toBe(201);
  await page.goto("/pronto");
  const click = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Adicionar 250 ml");
  await expect(page.getByText("250 ml", { exact: true })).toBeVisible();
  await click("Adicionar 1 refeição");
  await click("Deixar a garrafa à vista na próxima pausa");
  await expect(page.getByText("1/7 dias concluídos")).toBeVisible();
  await page.reload();
  await expect(page.getByText("250 ml", { exact: true })).toBeVisible();
  await page
    .getByRole("group", { name: "Últimos sete dias" })
    .getByRole("button")
    .first()
    .click();
  await expect(page.getByText("0 ml", { exact: true })).toBeVisible();
  await page.getByText("Continuar em outro navegador", { exact: true }).click();
  await click("Gerar código de transferência");
  const code = await page.getByLabel("Copie o código em privado").inputValue();
  const dest = await browser.newPage({ baseURL });
  try {
    await dest.goto("/pronto");
    await dest
      .getByText("Tenho um código de transferência", { exact: true })
      .click();
    await dest
      .getByLabel("Código de transferência", { exact: true })
      .fill(code);
    await dest.getByRole("button", { name: "Transferir perfil" }).click();
    await expect(dest.getByText("250 ml", { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("alert")).toContainText("sessão");
    await dest
      .getByRole("button", { name: "Excluir perfil", exact: true })
      .click();
    await dest.getByRole("button", { name: "Confirmar exclusão" }).click();
    await expect(dest).toHaveURL("/");
  } finally {
    await dest.close();
  }
});

test("aceite anterior e perguntas adaptativas na edição", async ({
  page,
  baseURL,
}) => {
  const csrf = (await (await page.request.get("/api/session")).json()).csrf;
  const created = await page.request.post("/api/onboarding", {
    headers: {
      Origin: new URL(baseURL!).origin,
      "X-CSRF-Token": csrf,
      "Idempotency-Key": "previous-version-test-0001",
    },
    data: {
      adult: true,
      synthetic: true,
      privacy_consent: true,
      text_version: "2026-11-v1",
      primary_goal: "organizar refeições",
    },
  });
  expect(created.status()).toBe(201);
  await page.goto("/pronto");
  await expect(page.getByText("Atualizamos a demonstração")).toBeVisible();
  await expect(page.getByText("Meu diário")).toHaveCount(0);
  await page.getByRole("link", { name: "Editar meu perfil" }).click();
  const action = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await expect(page.getByLabel("Li os avisos")).not.toBeChecked();
  await page.getByLabel("Li os avisos").check();
  await action("Voltar à revisão");
  await action("Editar Hábitos");
  const water = page.getByLabel("Quando seria mais fácil lembrar da água?");
  const plan = page.getByLabel("Quando prefere organizar o dia?");
  await expect(water).toHaveCount(0);
  await page.getByLabel("lembrar da água", { exact: true }).check();
  await water.selectOption("na pausa");
  await page.getByLabel("tempo", { exact: true }).check();
  await plan.selectOption("na véspera");
  await page.getByLabel("tempo", { exact: true }).uncheck();
  await expect(plan).toHaveCount(0);
  await action("Voltar à revisão");
  await page.getByLabel("Confirmo que usei").check();
  await action("Salvar alterações");
  await expect(page.getByText("Meu diário")).toBeVisible();
  await expect(
    page.getByText("Deixar a garrafa à vista na próxima pausa", {
      exact: true,
    }),
  ).toBeVisible();
  await action("Excluir perfil");
  await action("Confirmar exclusão");
  await expect(page).toHaveURL("/");
});
