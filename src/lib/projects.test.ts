import { describe, expect, it } from "vitest";
import {
  fallbackProjects,
  getFallbackProjects,
  mergeRepositories,
  type Repository,
} from "./projects";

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

describe("project repository data", () => {
  it("keeps the nine original projects in the curated fallback", () => {
    expect(fallbackProjects).toHaveLength(9);
    expect(fallbackProjects.map((project) => project.slug)).toEqual([
      "freevibe",
      "header-replay",
      "llm-web-guard",
      "ipp-doctor",
      "cups-support-bundle",
      "sbtfix",
      "macvibe",
      "HTransferPS5",
      "GTA-VI-Save-Lab",
    ]);
  });

  it("updates stars, forks and language from GitHub", () => {
    const projects = mergeRepositories([
      repository({ stargazers_count: 42, forks_count: 7, language: "Swift" }),
    ]);

    expect(projects.find((project) => project.slug === "sbtfix")).toMatchObject({
      slug: "sbtfix",
      stars: 42,
      forks: 7,
      language: "Swift",
    });
  });

  it("does not replace an original project with a fork", () => {
    const projects = mergeRepositories([
      repository({ fork: true, stargazers_count: 999 }),
    ]);

    expect(projects.find((project) => project.slug === "sbtfix")?.stars).toBe(10);
  });

  it("uses curated values when a repository is missing", () => {
    const projects = mergeRepositories([
      repository({ name: "unrelated", stargazers_count: 999 }),
    ]);

    expect(projects).toEqual(fallbackProjects);
  });

  it("keeps the freevibe card copy in Spanish for the Spanish site", () => {
    const projects = getFallbackProjects("es");

    expect(projects[0]).toMatchObject({
      slug: "freevibe",
      eyebrow: "TODAS LAS IA GRATIS, UN PROGRAMA",
      headline: "Todas las IA gratis para programar, en un solo programa.",
      platform: "CLI · Agente de código · 10 fuentes de IA",
      tags: ["IA gratis", "Agente de código", "Vibecoding"],
    });
  });

  it("sends freevibe's main button to the install steps, not a release", () => {
    for (const locale of ["es", "en"] as const) {
      const freevibe = getFallbackProjects(locale)[0];

      expect(freevibe).toMatchObject({
        slug: "freevibe",
        action: "install",
        release: "https://github.com/htsecurity/freevibe#get-started",
      });
      expect(freevibe.release).not.toContain("/releases");
    }
    expect(
      getFallbackProjects("es").filter((project) => project.action),
    ).toHaveLength(1);
  });

  it("localizes the curated copy for the English site", () => {
    const projects = getFallbackProjects("en");

    expect(projects[0]).toMatchObject({
      slug: "freevibe",
      eyebrow: "EVERY FREE AI, ONE PROGRAM",
      headline: "Every free AI for coding, in one program.",
      platform: "CLI · Coding agent · 10 AI sources",
      tags: ["Free AI", "Coding agent", "Vibecoding"],
    });
    expect(
      projects.find((project) => project.slug === "header-replay"),
    ).toMatchObject({
      slug: "header-replay",
      headline: "Test your headers before you break production.",
      imageAlt: "header-replay report with before-and-after screenshots",
    });
    expect(
      projects.find((project) => project.slug === "cups-support-bundle")?.tags,
    ).toContain("Privacy");
  });
});