import { expect, test } from "@playwright/test";

test("renders the portfolio and its four original projects", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Pequeñas apps\. Grandes superpoderes\./,
    }),
  ).toBeVisible();
  await expect(page.locator("article[aria-labelledby]")).toHaveCount(4);
  await expect(
    page.getByRole("link", { name: "Abrir sbtfix en GitHub" }),
  ).toHaveAttribute("href", "https://github.com/htsecurity/sbtfix");
  await expect(
    page.getByRole("link", { name: "Abrir GTA-VI-Save-Lab en GitHub" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/htsecurity/GTA-VI-Save-Lab",
  );
  expect(pageErrors).toEqual([]);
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
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));

    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  }
});