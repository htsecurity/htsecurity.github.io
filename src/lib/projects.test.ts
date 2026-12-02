import { describe, expect, it } from "vitest";
import {
  fallbackProjects,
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
    expect(fallbackProjects).toHaveLength(4);
    expect(fallbackProjects.map((project) => project.slug)).toEqual([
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

    expect(projects[0]).toMatchObject({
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

    expect(projects[0].stars).toBe(10);
  });

  it("uses curated values when a repository is missing", () => {
    const projects = mergeRepositories([
      repository({ name: "unrelated", stargazers_count: 999 }),
    ]);

    expect(projects).toEqual(fallbackProjects);
  });
});