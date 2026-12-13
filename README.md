# Rues Cooking Hub

Recipe archive, weekly meal plan and shopping list, self-hosted, for desktop and phone.

## Setup

Requires Node.js ≥ 22.18 (`node:sqlite` without a flag).

```sh
npm install
npx playwright install chromium   # once, for e2e
npm run dev                       # http://localhost:5173
```

## Checks

```sh
npm run proof        # typecheck, build, unit tests
npm run proof:full   # proof + Playwright e2e on phone and desktop viewports
```

`proof:full` serves the production build once per Playwright worker (two locally, three in CI), on
`$PORT + workerIndex` (default 4173) with a throwaway database at `.e2e/<port>.db`. A restarted worker gets a new index,
so a new port; keep parallel runs at least 10 apart (e.g. 4800, 4810). The fixture refuses a taken port and only
accepts a `/healthz` answer once its own server has printed its listening line.

A test runs on the desktop project unless its title is tagged: `@phone` runs it on the phone only, `@both` on both.
`@smoke` marks the critical journeys and `@nightly` the long size matrices; CI's gate skips `@nightly`
(`--grep-invert @nightly`), the nightly run and local `proof:full` run everything.

## Configuration

The production server (`node build`) reads these environment variables:

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | port to listen on |
| `HOST` | `0.0.0.0` | address to bind |
| `DATABASE_PATH` | `./data/rues-cooking-hub.db` | SQLite file; its directory is created, migrations apply on start |
| `PROTOCOL_HEADER` | unset | proxy header carrying the scheme, e.g. `x-forwarded-proto`; needed behind plain-http nginx for form posts |
| `BODY_SIZE_LIMIT` | `512K` | largest request body; set `16M` so recipe photos upload |

`GET /healthz` answers `ok` (200) while the database responds, 503 otherwise.

## Release

Tagging `v<version>` on a `main` commit starts the release run: it refuses a tag that doesn't match `package.json`
or isn't on `main`, builds the tarball itself, boots it once (`/healthz` must answer 200), and only then publishes it
as a GitHub release and opens the pin bump in Homelab-Managment. How to cut a release and the outward steps of the
first one: [docs/release.md](docs/release.md).
