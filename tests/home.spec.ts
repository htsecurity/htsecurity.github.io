import { expect, test } from "@playwright/test";

test("renders the portfolio and its ten projects", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Pequeñas apps\. Grandes superpoderes\./,
    }),
  ).toBeVisible();
  await expect(page.locator("article[aria-labelledby]")).toHaveCount(10);
  await expect(
    page.getByRole("link", { name: "Abrir sbtfix en GitHub" }),
  ).toHaveAttribute("href", "https://github.com/htsecurity/sbtfix");
  await expect(
    page.getByRole("link", { name: "Abrir GTA-VI-Save-Lab en GitHub" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/htsecurity/GTA-VI-Save-Lab",
  );

  // freevibe has no release files: its main button opens the install steps.
  const freevibe = page.locator('article[aria-labelledby="freevibe-title"]');
  await expect(freevibe.getByRole("link", { name: "Instalar" })).toHaveAttribute(
    "href",
    "https://github.com/htsecurity/freevibe#quick-start",
  );
  await expect(freevibe.getByRole("link", { name: "Descargar" })).toHaveCount(0);
  await expect(
    page
      .locator('article[aria-labelledby="sbtfix-title"]')
      .getByRole("link", { name: "Descargar" }),
  ).toHaveAttribute("href", "https://github.com/htsecurity/sbtfix/releases/latest");
  expect(pageErrors).toEqual([]);
});

// AbueloOS ships no APK: its main button opens the README, which starts
// with the 1-minute video.
test("sends the AbueloOS card to its README video in both languages", async ({
  page,
}) => {
  const cases = [
    {
      path: "/",
      label: "Ver el vídeo",
      openOnGitHub: "Abrir AbueloOS en GitHub",
      headline: "Un móvil que tus abuelos sí saben usar.",
      download: "Descargar",
    },
    {
      path: "/en/",
      label: "Watch the video",
      openOnGitHub: "Open AbueloOS on GitHub",
      headline: "A phone your grandparents can actually use.",
      download: "Download",
    },
  ];

  for (const { path, label, openOnGitHub, headline, download } of cases) {
    await page.goto(path);
    const abueloos = page.locator(
      'article[aria-labelledby="movil-abuelos-title"]',
    );

    await expect(
      abueloos.getByRole("heading", { level: 3, name: headline }),
    ).toBeVisible();
    await expect(abueloos.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/movil-abuelos#readme",
    );
    await expect(abueloos.getByRole("link", { name: download })).toHaveCount(0);
    await expect(
      abueloos.getByRole("link", { name: openOnGitHub }),
    ).toHaveAttribute("href", "https://github.com/htsecurity/movil-abuelos");

    // Search results and link previews name it too.
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /freevibe, AbueloOS, header-replay/,
    );
    await expect(page.locator('meta[name="keywords"]')).toHaveAttribute(
      "content",
      /AbueloOS/,
    );
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute("content", /Android/);
  }
});

test.describe("English site in an English browser", () => {
  test.use({ locale: "en-US" });

  test("renders the English site and switches back to Spanish", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/en/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Small apps\. Big superpowers\./,
      }),
    ).toBeVisible();
    await expect(page.locator("article[aria-labelledby]")).toHaveCount(10);
    await expect(
      page.getByRole("link", { name: "Open sbtfix on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/htsecurity/sbtfix");
    await expect(
      page
        .locator('article[aria-labelledby="freevibe-title"]')
        .getByRole("link", { name: "Install" }),
    ).toHaveAttribute("href", "https://github.com/htsecurity/freevibe#quick-start");

    await page.getByRole("link", { name: "Cambiar a español" }).click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Pequeñas apps\. Grandes superpoderes\./,
      }),
    ).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("switches language from the English mobile menu", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/en/");

    await page.getByRole("button", { name: "Open menu" }).click();
    const navigation = page.getByRole("navigation", {
      name: "Mobile navigation",
    });
    await expect(
      navigation.getByRole("link", { name: "Projects" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Cambiar a español" }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(
      page.getByRole("button", { name: "Abrir menú" }),
    ).toBeVisible();
  });
});

test("opens and closes the mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Abrir menú" });
  await menuButton.click();
  await expect(
    page.getByRole("navigation", { name: "Navegación móvil" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Navegación móvil" })
    .getByRole("link", { name: "Proyectos" })
    .click();

  await expect(
    page.getByRole("navigation", { name: "Navegación móvil" }),
  ).toBeHidden();
  await expect(page.locator("#proyectos")).toBeInViewport();
});

test("has no horizontal overflow at mobile, tablet and desktop widths", async ({
  page,
}) => {
  for (const path of ["/", "/en/"]) {
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));

      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});