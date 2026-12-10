import { expect, test, type Page } from "@playwright/test";

const KEYBOARD_ES = "Teclado de apps. Cada tecla con icono abre un proyecto.";
const KEYBOARD_EN = "App keyboard. Every key with an icon opens a project.";

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

function activeSheet(page: Page) {
  return page.locator('#hero-sheet .sheet[data-active="true"]');
}

/** The file the browser picked for the freevibe terminal recording. */
async function demoSource(page: Page): Promise<string> {
  const demo = page.locator("#freevibe picture img");
  await demo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => demo.evaluate((image: HTMLImageElement) => image.currentSrc))
    .not.toBe("");
  return demo.evaluate((image: HTMLImageElement) => image.currentSrc);
}

test("renders the portfolio, its keyboard and its twelve projects", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: /Pequeñas apps\. Grandes superpoderes\./ }),
  ).toBeVisible();
  await expect(page.getByRole("group", { name: KEYBOARD_ES }).getByRole("button")).toHaveCount(
    14, // 12 apps, sound and shortcuts
  );
  await expect(page.locator("article[aria-labelledby]")).toHaveCount(12);
  await expect(page.getByRole("link", { name: "Abrir sbtfix en GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/htsecurity/sbtfix",
  );
  await expect(
    page.getByRole("link", { name: "Abrir GTA VI Save Lab en GitHub" }),
  ).toHaveAttribute("href", "https://github.com/htsecurity/GTA-VI-Save-Lab");

  // freevibe installs from npm, so its main button opens the install steps, not a release.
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
  expect(errors).toEqual([]);
});

test("a key opens its app, from the screen or from the real keyboard", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  const keyboard = page.getByRole("group", { name: KEYBOARD_ES });

  await keyboard.getByRole("button", { name: "sbtfix" }).click();
  await expect(keyboard.getByRole("button", { name: "sbtfix" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(activeSheet(page)).toContainText("Tus auriculares Sony");
  await expect(
    page.locator("#hero-sheet").getByRole("link", { name: "Descargar" }),
  ).toHaveAttribute("href", "https://github.com/htsecurity/sbtfix/releases/latest");

  await page.keyboard.press("g");
  await expect(keyboard.getByRole("button", { name: "ghostbill" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(keyboard.getByRole("button", { name: "sbtfix" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await expect(activeSheet(page)).toContainText("Claude Code, Codex y OpenCode");

  // Letters with a modifier belong to the browser, not to the keyboard.
  await page.keyboard.press("Control+a");
  await expect(keyboard.getByRole("button", { name: "ghostbill" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(errors).toEqual([]);
});

test("the shortcuts key turns single-letter shortcuts off and remembers it", async ({ page }) => {
  await page.goto("/");
  const keyboard = page.getByRole("group", { name: KEYBOARD_ES });
  const shortcuts = keyboard.getByRole("button", { name: "Abrir apps con una letra del teclado" });

  await keyboard.getByRole("button", { name: "MacVibe" }).click();
  await shortcuts.click();
  await expect(shortcuts).toHaveAttribute("aria-pressed", "false");

  await page.keyboard.press("s");
  await expect(keyboard.getByRole("button", { name: "MacVibe" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.reload();
  await expect(
    page
      .getByRole("group", { name: KEYBOARD_ES })
      .getByRole("button", { name: "Abrir apps con una letra del teclado" }),
  ).toHaveAttribute("aria-pressed", "false");
});

test("the sound key is off until pressed, and keys still work with sound on", async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto("/");
  const keyboard = page.getByRole("group", { name: KEYBOARD_ES });
  const sound = keyboard.getByRole("button", { name: "Sonido de las teclas" });

  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await expect(sound).toContainText("Sonido: sí");

  // Both paths play the sound: a click on screen and a real key press.
  await keyboard.getByRole("button", { name: "Downloady" }).click();
  await expect(activeSheet(page)).toContainText("1.800 webs");
  await page.keyboard.press("l");
  await expect(activeSheet(page)).toContainText("prompt injection");
  expect(errors).toEqual([]);
});

test("sends AbueloOS to its README video in both languages", async ({ page }) => {
  const cases = [
    {
      path: "/",
      title: "Un móvil que tus abuelos sí saben usar.",
      video: "Ver el vídeo (1:11)",
      installTutorial: "Mira cómo se instala (5:39)",
      tileVideo: "Ver el vídeo",
      download: "Descargar",
      openOnGitHub: "Abrir AbueloOS en GitHub",
    },
    {
      path: "/en/",
      title: "A phone your grandparents can actually use.",
      video: "Watch the video (1:11)",
      installTutorial: "Watch how to install it, in Spanish (5:39)",
      tileVideo: "Watch the video",
      download: "Download",
      openOnGitHub: "Open AbueloOS on GitHub",
    },
  ];

  for (const { path, title, video, installTutorial, tileVideo, download, openOnGitHub } of cases) {
    await page.goto(path);
    const section = page.locator("#abueloos");

    await expect(section.getByRole("heading", { level: 2, name: title })).toBeVisible();
    await expect(section.getByRole("link", { name: video })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/movil-abuelos#readme",
    );
    // The install tutorial is in Spanish on both sites, like the app.
    await expect(section.getByRole("link", { name: installTutorial })).toHaveAttribute(
      "href",
      "https://youtu.be/6awlkdtrnnU",
    );

    const tile = page.locator('article[aria-labelledby="movil-abuelos-title"]');
    await expect(tile.getByRole("link", { name: tileVideo })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/movil-abuelos#readme",
    );
    await expect(tile.getByRole("link", { name: download })).toHaveCount(0);
    await expect(tile.getByRole("link", { name: openOnGitHub })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/movil-abuelos",
    );

    // Search results and link previews name the projects too.
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /AbueloOS, freevibe, ghostbill/,
    );
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
      "content",
      /Android/,
    );
  }
});

test("copies the freevibe install command", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const section = page.locator("#freevibe");

  await section.getByRole("button", { name: "Copiar el comando" }).click();
  await expect(section.getByRole("status")).toHaveText("Copiado");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "npx freevibe",
  );
  expect(await demoSource(page)).toMatch(/\/freevibe\/demo-es\.svg$/);
  await expect(section.locator("picture img")).toHaveAttribute("alt", /los 4 tests pasan$/);
});

test("a hand selection of the install command leaves out the $ prompt", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const command = page.locator("#freevibe .command-text");

  // The code element selects as a whole on click; the prompt must not come along.
  await command.click();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe("npx freevibe");
  await page.keyboard.press("ControlOrMeta+C");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npx freevibe");
});

test("links the freevibe videos and current release in each site's language", async ({ page }) => {
  const release = "https://github.com/htsecurity/freevibe/releases/tag/v0.3.3";
  const cases = [
    {
      path: "/",
      links: [
        { name: "Mira el tutorial (3:58)", href: "https://youtu.be/wOt-kT0huo8" },
        { name: "Vídeo de la v0.3 (56 s)", href: "https://youtu.be/jHlmtw5v3hw" },
        { name: "Versión 0.3.3", href: release },
      ],
      requirement: "La versión 0.3.3 es preliminar.",
    },
    {
      path: "/en/",
      links: [
        { name: "Watch the tutorial (3:58)", href: "https://youtu.be/KeApv_OvuEQ" },
        { name: "The v0.3 video (56 s)", href: "https://youtu.be/1zPMbdu6cRk" },
        { name: "Version 0.3.3", href: release },
      ],
      requirement: "Version 0.3.3 is a preview.",
    },
  ];

  for (const { path, links, requirement } of cases) {
    await page.goto(path);
    const section = page.locator("#freevibe");
    for (const { name, href } of links) {
      await expect(section.getByRole("link", { name })).toHaveAttribute("href", href);
    }
    await expect(section).toContainText(requirement);
    await expect(section.locator("code")).toContainText("npx freevibe");
  }
});

test("tells visitors at every width that the AbueloOS screenshots use sample data", async ({
  page,
}) => {
  const cases = [
    { path: "/", note: "Capturas reales con datos de ejemplo." },
    { path: "/en/", note: "Real screenshots with sample data. The app is in Spanish." },
  ];

  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const { path, note } of cases) {
      await page.goto(path);
      const counts = await page.locator("#abueloos").evaluate((section, text) => {
        const notes = Array.from(section.querySelectorAll("p")).filter(
          (node) => node.textContent === text,
        );
        // In the accessibility tree: not under aria-hidden, not under display:none.
        const isAnnounced = (node: Element) => {
          if (node.closest('[aria-hidden="true"]')) return false;
          for (let element: Element | null = node; element; element = element.parentElement) {
            if (getComputedStyle(element).display === "none") return false;
          }
          return true;
        };
        // On screen: a real box, so the 1px sr-only copy does not count.
        const isSeen = (node: Element) => {
          const box = node.getBoundingClientRect();
          return box.width > 1 && box.height > 1 && node.checkVisibility();
        };
        return {
          seen: notes.filter(isSeen).length,
          announced: notes.filter(isAnnounced).length,
        };
      }, note);

      // Seen once on every screen, and read once by screen readers, never twice.
      expect(counts, `${path} at ${width}px`).toEqual({ seen: 1, announced: 1 });
    }
  }
});

test("serves every AbueloOS story screenshot", async ({ page }) => {
  await page.goto("/");
  const sources = await page
    .locator("#abueloos .phone--sticky img")
    .evaluateAll((images) => images.map((image) => image.getAttribute("src") ?? ""));

  expect(sources).toEqual([
    "/abueloos/home.webp",
    "/abueloos/call.webp",
    "/abueloos/incoming-call.webp",
    "/abueloos/family-medicines.webp",
    "/abueloos/family-buttons.webp",
  ]);
  for (const source of sources) {
    const response = await page.request.get(source);
    expect(response.status(), source).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/webp");
  }
});

test("filters the app list by topic", async ({ page }) => {
  await page.goto("/");
  const tools = page.locator("#tools");

  await tools.getByRole("button", { name: /^Seguridad/ }).click();
  await expect(tools.locator("article")).toHaveCount(2);
  await expect(tools.getByRole("heading", { level: 3, name: "llm-web-guard" })).toBeVisible();
  await expect(tools.getByRole("status")).toHaveText("Se muestran 2 apps");

  await tools.getByRole("button", { name: /^Todas/ }).click();
  await expect(tools.locator("article")).toHaveCount(12);
});

test.describe("English site in an English browser", () => {
  test.use({ locale: "en-US" });

  test("renders the English site and switches back to Spanish", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/en/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { level: 1, name: /Small apps\. Big superpowers\./ }),
    ).toBeVisible();
    await expect(page.locator("article[aria-labelledby]")).toHaveCount(12);
    await expect(page.getByRole("link", { name: "Open sbtfix on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/sbtfix",
    );

    await page.getByRole("group", { name: KEYBOARD_EN }).getByRole("button", { name: "freevibe" }).click();
    await expect(page.locator("#hero-sheet").getByRole("link", { name: "Install" })).toHaveAttribute(
      "href",
      "https://github.com/htsecurity/freevibe#quick-start",
    );

    await page.getByRole("banner").getByRole("link", { name: "Cambiar a español" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    expect(errors).toEqual([]);
  });
});

test("switches language from a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  await page.getByRole("banner").getByRole("link", { name: "Switch to English" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Cambiar a español" }),
  ).toBeVisible();
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows the keys at once and never presses one by itself", async ({ page }) => {
    await page.goto("/");
    const keyboard = page.getByRole("group", { name: KEYBOARD_ES });

    await expect(keyboard.getByRole("button", { name: "AbueloOS" })).toBeVisible();
    expect(
      await keyboard
        .getByRole("button", { name: "AbueloOS" })
        .evaluate((node) => getComputedStyle(node).animationName),
    ).toBe("none");
    await page.waitForTimeout(3200);
    await expect(keyboard.getByRole("button", { name: "AbueloOS" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // The terminal recording is swapped for a still of the finished session.
    expect(await demoSource(page)).toMatch(/\/freevibe\/demo-es-still\.svg$/);
  });
});

test("has no horizontal overflow at mobile, tablet and desktop widths", async ({ page }) => {
  for (const path of ["/", "/en/"]) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        // Sections clip their own overflow, so the page width alone can hide
        // a column that is wider than the screen. Measure every element,
        // except the install command's own scroller and hidden key tooltips.
        widest: Math.max(
          ...[...document.querySelectorAll("main *")]
            .filter((element) => !element.closest(".command-text, .key-tip"))
            .map((element) => element.getBoundingClientRect().right),
        ),
      }));

      expect(dimensions.document, `${path} at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewport,
      );
      expect(dimensions.widest, `${path} content at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewport + 1,
      );
    }
  }
});
