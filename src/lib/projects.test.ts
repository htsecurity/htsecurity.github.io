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
  it("keeps the four original projects in the curated fallback", () => {
    expect(fallbackProjects).toHaveLength(8);
    expect(fallbackProjects.map((project) => project.slug)).toEqual([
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

  it("localizes the curated copy for the English site", () => {
    const projects = getFallbackProjects("en");

    expect(projects[0]).toMatchObject({
      slug: "header-replay",
      headline: "Test your headers before you break production.",
      imageAlt: "header-replay report with before-and-after screenshots",
    });
    expect(
      projects.find((project) => project.slug === "cups-support-bundle")?.tags,
    ).toContain("Privacy");
  });
});