import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  categories,
  fallbackProjects,
  getFallbackProjects,
  mergeRepositories,
  type Repository,
} from "./projects";

const PUBLIC_DIR = join(process.cwd(), "public");

function repository(overrides: Partial<Repository>): Repository {
  return {
    name: "sbtfix",
    html_url: "https://github.com/htsecurity/sbtfix",
    description: "Sony headphones on macOS",
    fork: false,
    stargazers_count: 10,
    forks_count: 4,
    language: "Swift",
    license: { spdx_id: "MIT" },
    ...overrides,
  };
}

describe("project catalogue", () => {
  it("lists the twelve projects with AbueloOS and freevibe first", () => {
    expect(fallbackProjects.map((project) => project.slug)).toEqual([
      "movil-abuelos",
      "freevibe",
      "ghostbill",
      "llm-web-guard",
      "header-replay",
      "sbtfix",
      "macvibe",
      "downloady",
      "HTransferPS5",
      "GTA-VI-Save-Lab",
      "ipp-doctor",
      "cups-support-bundle",
    ]);
    expect(
      fallbackProjects.filter((project) => project.flagship).map((project) => project.name),
    ).toEqual(["AbueloOS", "freevibe"]);
  });

  it("gives every project its own single letter on the keyboard", () => {
    const hotkeys = fallbackProjects.map((project) => project.hotkey);

    expect(new Set(hotkeys).size).toBe(hotkeys.length);
    for (const hotkey of hotkeys) expect(hotkey).toMatch(/^[A-Z]$/);
    expect(fallbackProjects.find((project) => project.hotkey === "A")?.name).toBe("AbueloOS");
    expect(fallbackProjects.find((project) => project.hotkey === "F")?.name).toBe("freevibe");
  });

  it("puts every project in a known category, and every category has a project", () => {
    for (const project of fallbackProjects) expect(categories).toContain(project.category);
    for (const category of categories) {
      expect(fallbackProjects.some((project) => project.category === category)).toBe(true);
    }
  });

  it("ships an icon for every project", () => {
    for (const project of fallbackProjects) {
      expect(existsSync(join(PUBLIC_DIR, project.icon)), project.icon).toBe(true);
    }
  });

  it("points every main button inside the project's own repository", () => {
    for (const project of fallbackProjects) {
      expect(project.repository).toBe(`https://github.com/htsecurity/${project.slug}`);
      expect(project.action.href.startsWith(project.repository)).toBe(true);
    }
  });

  it("sends AbueloOS to its README video and freevibe to its install steps", () => {
    for (const locale of ["es", "en"] as const) {
      const [abueloos, freevibe] = getFallbackProjects(locale);

      // AbueloOS's release has no APK; the README opens with the video.
      expect(abueloos?.action).toEqual({
        kind: "video",
        href: "https://github.com/htsecurity/movil-abuelos#readme",
      });
      // freevibe installs from npm, so its button opens the install steps, not a release.
      expect(freevibe?.action).toEqual({
        kind: "install",
        href: "https://github.com/htsecurity/freevibe#quick-start",
      });
    }
  });

  it("localizes the copy", () => {
    const [abueloosEs] = getFallbackProjects("es");
    const [abueloosEn] = getFallbackProjects("en");

    expect(abueloosEs?.tagline).toContain("abuelos");
    expect(abueloosEs?.platform).toContain("iPhone y Android");
    expect(abueloosEn?.tagline).toContain("grandparents");
    expect(abueloosEn?.platform).toContain("iPhone and Android");
  });
});

describe("live repository data", () => {
  it("updates stars, forks and language from GitHub", () => {
    const projects = mergeRepositories([
      repository({ stargazers_count: 42, forks_count: 7, language: "Swift" }),
    ]);

    expect(projects.find((project) => project.slug === "sbtfix")).toMatchObject({
      stars: 42,
      forks: 7,
      language: "Swift",
    });
  });

  it("matches repository names without caring about case", () => {
    const projects = mergeRepositories([
      repository({ name: "MacVibe", stargazers_count: 5 }),
    ]);

    expect(projects.find((project) => project.slug === "macvibe")?.stars).toBe(5);
  });

  it("does not replace an original project with a fork", () => {
    const projects = mergeRepositories([repository({ fork: true, stargazers_count: 999 })]);

    expect(projects.find((project) => project.slug === "sbtfix")?.stars).toBe(10);
  });

  it("keeps the curated licence when GitHub reports NOASSERTION", () => {
    const projects = mergeRepositories([
      repository({ name: "HTransferPS5", license: { spdx_id: "NOASSERTION" } }),
    ]);

    expect(projects.find((project) => project.slug === "HTransferPS5")?.license).toBe("GPL-3.0");
  });

  it("uses curated values when a repository is missing", () => {
    const projects = mergeRepositories([repository({ name: "unrelated", stargazers_count: 999 })]);

    expect(projects).toEqual(fallbackProjects);
  });
});
