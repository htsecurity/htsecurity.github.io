# Decisions

- 2026-12-02: Showcase only the four original repositories; omit the two forks so the portfolio highlights the author's own work.
- 2026-12-02: Use Spanish copy with English code identifiers, matching the global instruction for Spanish-facing interfaces.
- 2026-12-02: Fetch public GitHub repository metadata at build time with a complete curated fallback, avoiding tokens, rate-limit failures and empty states. The GitHub Actions workflow refreshes it daily.
- 2026-12-02: Publish as a static GitHub Pages user site at https://htsecurity.github.io, with the same URL added to the GitHub profile.
- 2026-12-02: Use real screenshots from the repositories rather than generated or generic stock imagery.
- 2026-12-02: Keep the decorative 3D/pointer effects on the client, while leaving the catalogue, metadata and page shell server-rendered and statically prerenderable.
- 2026-12-07: Add AbueloOS (repo movil-abuelos) right after freevibe. Its slug is the repo name so live stars merge; its display and aria name is "AbueloOS".
- 2026-12-07: AbueloOS has no APK in its releases, so its main button is a new "video" action ("Ver el vídeo" / "Watch the video") that opens the README, which starts with the 1-minute video.
- 2026-12-07: Self-host the AbueloOS README banner and the family app's launcher icon under public/projects, like every other card. The banner has Spanish text baked in and is shown on /en/ too, because the app itself is Spanish-only.
- 2026-12-07: AbueloOS colours are theme tokens (abuelo-*): night card, photos-blue glow, sun-yellow eyebrow, call-green icon. Green and blue are too dim for small text on night.
- 2026-12-07: Ten cards lay out as five 7/5 · 5/7 pairs on xl; below xl freevibe and AbueloOS are full width and the other eight form even pairs.
- 2026-12-08: Name freevibe and AbueloOS first in both layouts' meta description and keywords (card order), and add Android to the meta and link-preview descriptions. freevibe was missing from that list too; a project list without the first card read wrong.
