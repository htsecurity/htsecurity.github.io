/** Flagship projects that have their own section on the page, by repository slug. */
const PROJECT_SECTIONS: Record<string, string> = {
  "movil-abuelos": "abueloos",
  freevibe: "freevibe",
};

export function sectionFor(slug: string): string | undefined {
  return PROJECT_SECTIONS[slug];
}
