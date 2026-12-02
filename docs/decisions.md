# Decisions

- 2026-12-02: Showcase only the four original repositories; omit the two forks so the portfolio highlights the author's own work.
- 2026-12-02: Use Spanish copy with English code identifiers, matching the global instruction for Spanish-facing interfaces.
- 2026-12-02: Fetch public GitHub repository metadata at build time with a complete curated fallback, avoiding tokens, rate-limit failures and empty states. The GitHub Actions workflow refreshes it daily.
- 2026-12-02: Publish as a static GitHub Pages user site at https://htsecurity.github.io, with the same URL added to the GitHub profile.
- 2026-12-02: Use real screenshots from the repositories rather than generated or generic stock imagery.
- 2026-12-02: Keep the decorative 3D/pointer effects on the client, while leaving the catalogue, metadata and page shell server-rendered and statically prerenderable.