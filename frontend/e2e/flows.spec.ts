import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [375, 768, 1440])
  test(`landing ${width}px accessible without horizontal overflow`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Sua rotina. Seu ritmo. Sua Nuvvi.",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    await page.evaluate(() => {
      (document.activeElement as HTMLElement)?.blur();
    });
    await page.screenshot({
      path: `../docs/screenshots/landing-${width}.png`,
      fullPage: true,
    });
    if (width === 1440)
      await page.screenshot({
        path: "../docs/screenshots/landing-desktop.png",
      });
    if (width === 375) {
      await page.getByRole("button", { name: "Menu" }).click();
      await expect(
        page.getByRole("navigation", { name: "Principal" }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    }
  });
test("interactive preview preserves the selected focus and changes conversation tone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Explorar um perfil de exemplo" })
    .click();
  const preview = page.locator(".experience-frame");
  await preview
    .getByRole("button", { name: "hidratação", exact: true })
    .click();
  await expect(
    preview.getByText("Lembrar de beber água", { exact: true }),
  ).toBeVisible();
  await preview
    .getByRole("button", { name: "Minha conversa", exact: true })
    .click();
  await expect(
    preview.getByText("Como posso lembrar da água?", { exact: true }),
  ).toBeVisible();
  await expect(preview.locator(".preview-chat-bubble").last()).toContainText(
    "garrafa",
  );
  await preview
    .getByRole("button", { name: "Meu perfil", exact: true })
    .click();
  await expect(
    preview.getByRole("button", { name: "hidratação", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  const tones = page.getByRole("group", { name: "Experimente um estilo" });
  await tones.getByRole("button", { name: "Direto", exact: true }).click();
  const shortReply = await page.locator(".sample-reply").innerText();
  await tones.getByRole("button", { name: "Explicativo", exact: true }).click();
  await expect(
    tones.getByRole("button", { name: "Explicativo", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".sample-reply")).not.toHaveText(shortReply);
  expect(
    (await page.locator(".sample-reply").innerText()).length,
  ).toBeGreaterThan(shortReply.length);
});

test("onboarding, edit, persisted profile, simulation, export and delete", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  test.setTimeout(90000);
  await page.goto("/comecar");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("alert")).toContainText("18 anos");
  await page.getByLabel("Tenho 18 anos ou mais.").check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("alert")).toContainText("aceite");
  await page.getByLabel("Li os avisos", { exact: false }).check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Próxima pergunta" }).click();
  await page.getByRole("button", { name: "Pergunta anterior" }).click();
  await page.getByRole("button", { name: "Ver etapa completa" }).click();
  await page.getByLabel("Como podemos chamar").fill("Alex fictício E2E");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(
    page.getByRole("radio", { name: "organizar refeições", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("alert")).toContainText("principal");
  await page
    .getByRole("radio", { name: "organizar refeições", exact: true })
    .check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Adicionar horário" }).click();
  await page.getByLabel("Refeição 1", { exact: true }).fill("12:30");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Seus hábitos",
  );
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByLabel("cozinha", { exact: true }).check();
  await expect(page.getByLabel("Tempo disponível")).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByLabel("Modalidade")).toHaveCount(0);
  await page.getByLabel("Pratico alguma").check();
  await page.getByLabel("Modalidade").fill("caminhada fictícia");
  await page.getByLabel("Pratico alguma").uncheck();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByLabel("Quero configurar uma preferência").check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("alert")).toContainText("dias e tipos");
  await page.getByLabel("Não quero lembretes").check();
  await expect(page.getByLabel("Frequência desejada")).toHaveCount(0);
  await page.getByLabel("Tom da conversa").selectOption("direto");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Editar Sobre você" }).click();
  await page.getByLabel("Como podemos chamar").fill("Alex revisado");
  await page.getByRole("button", { name: "Voltar à revisão" }).click();
  await page.getByRole("button", { name: "Confirmar e criar perfil" }).click();
  await expect(page.getByRole("alert")).toContainText("fictícios");
  await page.getByLabel("Confirmo que usei").check();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.evaluate(() => {
    (document.activeElement as HTMLElement)?.blur();
  });
  await page.screenshot({
    path: "../docs/screenshots/onboarding-375.png",
    fullPage: true,
  });
  await page.route(
    "**/api/onboarding",
    async (route) => {
      await route.fetch();
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          detail: "Falha de conexão simulada. Tente novamente.",
        }),
      });
    },
    { times: 1 },
  );
  await Promise.all([
    page.waitForResponse(
      (r) => r.url().endsWith("/api/onboarding") && r.status() === 503,
    ),
    page.getByRole("button", { name: "Confirmar e criar perfil" }).click(),
  ]);
  await expect(page.locator("#form-error[role=alert]")).toContainText(
    "Falha de conexão",
  );
  await page.getByRole("button", { name: "Confirmar e criar perfil" }).click();
  await expect(page).toHaveURL(/\/pronto/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Sua Nuvvi está pronta!",
  );
  await page.reload();
  await expect(page.getByText("Alex revisado, suas")).toBeVisible();
  await page.getByRole("link", { name: "Editar meu perfil" }).click();
  await page.getByRole("button", { name: "Editar Comunicação" }).click();
  await page.getByLabel("Tom da conversa").selectOption("explicativo");
  await page.getByRole("button", { name: "Voltar à revisão" }).click();
  await page.getByRole("button", { name: "Salvar alterações" }).click();
  await expect(page).toHaveURL(/\/pronto/);
  await page
    .getByRole("button", { name: "Começar pelo WhatsApp · simulação" })
    .click();
  await page
    .getByRole("button", { name: "Confirmar vínculo simulado" })
    .click();
  await page.getByRole("button", { name: "Simular conversa" }).click();
  await page.getByRole("button", { name: "organização", exact: true }).click();
  await expect(page.getByRole("log")).toContainText("Vamos entender juntos.");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => {
    (document.activeElement as HTMLElement)?.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.screenshot({
    path: "../docs/screenshots/profile-1440.png",
    fullPage: true,
  });
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Exportar dados" }).click();
  expect((await download).suggestedFilename()).toBe("nuvvi-demo.json");
  await page
    .getByRole("button", { name: "Excluir perfil", exact: true })
    .click();
  await page.getByRole("button", { name: "Confirmar exclusão" }).click();
  await expect(page).toHaveURL("/");
  await page.goto("/pronto");
  await expect(page.getByRole("alert")).toContainText("sessão");
});
test("reduced motion and keyboard navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Explorar um perfil de exemplo" })
    .click();
  expect(
    await page
      .locator(".experience-frame")
      .evaluate((e) => getComputedStyle(e).animationName),
  ).toBe("none");
});

test("cenários da conversa e controles de recursos", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Explorar um perfil de exemplo" })
    .click();
  const topics = page.getByRole("group", { name: "Situação da conversa" });
  for (const topic of [
    "Refeições",
    "Rotina",
    "Hábitos",
    "Preferências",
    "Hidratação",
  ]) {
    const button = topics.getByRole("button", { name: topic });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".channel-log .phone-received")).toBeVisible();
  }
  await page.getByRole("button", { name: /Copos no exemplo: 1/ }).click();
  await expect(
    page.getByRole("button", { name: /Copos no exemplo: 2/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Alex · tom direto/ }).click();
  await expect(
    page.getByRole("button", { name: /Bia · tom explicativo/ }),
  ).toBeVisible();
});

test("The Icon: cenários, âncoras, FAQ e entrada no cadastro", async ({
  page,
}) => {
  await page.goto("/");
  const choices = page.getByRole("group", { name: "Exemplos de conversa" });
  for (const [topic, answer] of [
    ["Hidratação", "pequenas pausas"],
    ["Organização", "hábitos mais flexíveis"],
    ["Alimentação", "opções práticas"],
  ]) {
    await choices.getByRole("button", { name: topic }).click();
    await expect(page.locator(".icon-dialog")).toContainText(answer);
  }
  for (const anchor of ["recursos", "como-funciona", "duvidas"]) {
    await page.locator('header a[href="/#' + anchor + '"]').click();
    await expect(page.locator("#" + anchor)).toBeInViewport();
  }
  await page.getByText("Já posso conversar pelo WhatsApp?").click();
  await expect(page.getByText(/A integração está nos planos/)).toBeVisible();
  await page.getByRole("link", { name: "Experimentar demonstração" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Antes de começar",
  );
});
