# htsecurity portfolio

A responsive portfolio in Spanish (`/`) and English (`/en/`) for the original
projects by [htsecurity](https://github.com/htsecurity): freevibe (every free AI
for coding, in one program), AbueloOS (a phone your grandparents can actually
use), header-replay, llm-web-guard, ipp-doctor, cups-support-bundle, sbtfix,
MacVibe, HTransferPS5 and GTA VI Save Lab.

## Stack

- Next.js 16 App Router and React 19
- TypeScript strict
- Tailwind CSS 4
- Motion for entrances, scroll progress and pointer interactions
- GitHub REST API with Zod validation, hourly caching and curated fallbacks

## Development

See [RUN.md](RUN.md). The home page is in `src/app/page.tsx`; the project
catalogue and GitHub integration are in `src/lib/projects.ts`.

The interface uses real screenshots from each project. Tests cover repository
merging, page rendering, mobile navigation and horizontal overflow at 375,
768 and 1440 px.

## Deployment

Pushes to `main` deploy the static export to GitHub Pages through
`.github/workflows/deploy.yml`. The workflow also runs every day to refresh the
public GitHub repository metadata. The production URL is
https://htsecurity.github.io.