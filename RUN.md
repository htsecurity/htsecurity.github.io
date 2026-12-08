# Run

## First time

```bash
pnpm install
pnpm exec playwright install chromium
```

No environment variables or test logins are needed.

## Start

```bash
pnpm dev
```

Open http://localhost:3000.

For a static production preview:

```bash
pnpm build
python3 -m http.server 3000 --directory out
```

Open http://localhost:3000. The `out/` directory is exactly what GitHub
Pages publishes.

## Checks

```bash
pnpm check       # TypeScript, ESLint and Vitest
pnpm test:e2e    # Playwright against the local site
```

To test a server that is already running instead (another port, the static
export, or the live site), set `PLAYWRIGHT_BASE_URL`. Python's static server
can't keep up with parallel workers, so use one:

```bash
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 pnpm test:e2e --workers=1
PLAYWRIGHT_BASE_URL=https://htsecurity.github.io pnpm test:e2e
```

## Stop

Press Ctrl+C in the terminal running `pnpm dev` or the static preview server.