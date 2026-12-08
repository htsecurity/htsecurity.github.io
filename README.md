# htsecurity portfolio

A portfolio in Spanish (`/`) and English (`/en/`) for the twelve original
projects by [htsecurity](https://github.com/htsecurity). The hero is a keyboard
made of the apps: press A for AbueloOS (a phone your grandparents can actually
use), F for freevibe (a coding agent on free AI), or the letter of ghostbill,
Downloady, llm-web-guard, header-replay, sbtfix, MacVibe, HTransferPS5,
GTA VI Save Lab, ipp-doctor and cups-support-bundle, on screen or on your own
keyboard.

## Stack

- Next.js 16 App Router and React 19
- TypeScript strict
- Tailwind CSS 4
- CSS for the keyboard (keycaps, drop-in, presses) and the scroll-driven capybara;
  Motion only for the filterable app grid
- WebAudio for the optional key sound (off by default, no audio files)
- Atkinson Hyperlegible Next and Mono, self-hosted (OFL)
- GitHub REST API with Zod validation and curated fallbacks

## Development

See [RUN.md](RUN.md). Both languages render `src/components/home-page.tsx`;
copy lives in `src/lib/i18n.ts`, and the project catalogue (letters,
categories, links) and the GitHub integration in `src/lib/projects.ts`.

The interface uses real screenshots and recordings from each project. Unit
tests cover the catalogue and repository merging; Playwright covers the
keyboard (on-screen and physical keys, the shortcuts switch, sound), the
AbueloOS and freevibe links, copying the install command, the filters,
both languages, reduced motion and horizontal overflow from 320 to 1440 px.

## Deployment

Pushes to `main` deploy the static export to GitHub Pages through
`.github/workflows/deploy.yml`. The workflow also runs every day to refresh the
public GitHub repository metadata. The production URL is
https://htsecurity.github.io.