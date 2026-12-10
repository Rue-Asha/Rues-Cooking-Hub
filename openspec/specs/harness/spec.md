# harness Specification

## Purpose
TBD - created by archiving change build-cooking-hub. Update Purpose after archive.
## Requirements
### Requirement: Proof commands
The repo SHALL provide `npm run proof` (the fingerprint guards `check-slop` and `check-drift`, svelte-check with `--fail-on-warnings`, build, vitest with the `unit` and `component` projects) and `npm run proof:full` (proof plus Playwright e2e). Both SHALL print the name of every passed test (vitest `--reporter=verbose`, Playwright `--reporter=list`) and exit non-zero on any failure. The e2e servers SHALL listen on `$PORT` (default 4173) plus the worker index and each use a fresh database at `.e2e/<its port>.db`, removed before the server starts, never the dev database.

#### Scenario: Proof prints test names and passes
- **WHEN** `npm run proof` runs on a clean checkout with all tests passing
- **THEN** the output lists each passed unit test by name and the command exits 0
- **proof:** manual (infrastructure; proven by running it, its output is the evidence every other unit relies on)

#### Scenario: Proof fails on a failing check
- **WHEN** a typecheck error, build error, failing test, `check-slop` violation or edited vendored file is present
- **THEN** `npm run proof` and `npm run proof:full` exit non-zero
- **proof:** manual (infrastructure; proven once in U1 with a deliberate raw colour and a deliberate vendored edit, then reverted)

#### Scenario: Proof runs the fingerprint guards
- **WHEN** `package.json` is read
- **THEN** `proof` runs the slop check and `scripts/fingerprint/check-drift.mjs` before `npm run check`
- **proof:** unit

### Requirement: E2E projects and isolation
Playwright SHALL run two projects, `desktop` (1280×800) and `phone` (390×844, touch, mobile). A test SHALL run in
`desktop` only unless its title carries `@phone` (phone only) or `@both` (both projects); a test that depends on the
phone layout or on touch (it calls `posture()`, reads `isMobile`, `hasTouch` or the project name) SHALL carry one of the
two tags, and no test SHALL carry both. A test that only uses `request` SHALL run on desktop; a test that sets its own
viewport SHALL be `@phone` or desktop according to that viewport. Each Playwright worker SHALL start its own built
adapter-node server (`node build`, from `$E2E_APP_DIR` when set) through the worker-scoped fixture in
`e2e/fixtures.ts`, on port `$PORT` (default 4173) plus its `workerIndex`, with `DATABASE_PATH=.e2e/<port>.db` (and that
file's `-wal`/`-shm`) removed before the server starts, and SHALL poll `/healthz` until it answers before the worker's
first test. The config SHALL have no `webServer` block and every e2e test file SHALL import `test` from
`./fixtures.ts`. The server SHALL get `COOKING_HUB_TEST=1`, `PROTOCOL_HEADER=x-forwarded-proto` and
`BODY_SIZE_LIMIT=16M`, and every request SHALL send `x-forwarded-proto: http`. A `/__test/*` call SHALL reach only the
calling worker's server. Playwright SHALL use 3 workers in CI and 2 locally. Every test that reads or writes data SHALL
start with the reset helper and seed what it needs, and every e2e test SHALL wait for `html[data-hydrated]` before
interacting.

#### Scenario: Each worker gets its own server and database
- **WHEN** `PORT=5620 npm run proof:full` runs with two workers
- **THEN** each test's server listens on `5620 + workerIndex`, that server's database is `.e2e/<its port>.db` with the migrations applied, and nothing is written to the dev database
- **proof:** e2e

#### Scenario: A replacement worker starts on its own port
- **WHEN** Playwright replaces a crashed worker and the new worker has `workerIndex` 3 while `PORT` is 4800
- **THEN** the fixture starts its server on 4803 with `.e2e/4803.db`
- **proof:** unit

#### Scenario: A stale worker database is removed
- **WHEN** `.e2e/<port>.db`, `.e2e/<port>.db-wal` and `.e2e/<port>.db-shm` exist from an earlier run and the worker for that port starts
- **THEN** all three files are deleted before the server starts, so the server creates a fresh database
- **proof:** unit

#### Scenario: Tests wait until the worker's server answers
- **WHEN** the fixture has started the server
- **THEN** it polls `/healthz` until it answers 200 before yielding, and when the server never answers within the timeout the worker fails with the server's output in the error
- **proof:** unit

#### Scenario: A taken port is refused
- **WHEN** a worker's port already has a listener, or the `/healthz` answer comes before the worker's own server has printed its listening line
- **THEN** the fixture fails naming the port and "already taken" in the first case, and in the second keeps waiting and fails with the server's output instead of testing against the foreign server
- **proof:** unit

#### Scenario: The worker server gets the test environment
- **WHEN** the fixture builds the environment for a worker server on port 4801
- **THEN** it holds `PORT=4801`, `DATABASE_PATH` ending in `.e2e/4801.db`, `COOKING_HUB_TEST=1`, `PROTOCOL_HEADER=x-forwarded-proto` and `BODY_SIZE_LIMIT=16M`
- **proof:** unit

#### Scenario: CI runs three workers, local runs two
- **WHEN** `playwright.config.ts` is loaded with `CI` set and without it
- **THEN** `workers` is 3 with `CI` set and 2 without
- **proof:** unit

#### Scenario: Every e2e file uses the worker fixture
- **WHEN** `playwright.config.ts` and every `e2e/*.test.ts` are read
- **THEN** the config has no `webServer` block and no `testIgnore`, every test file imports `test` from `./fixtures.ts`, none imports `test` from `@playwright/test`, and none reads `process.env.PORT`
- **proof:** unit

#### Scenario: Tests without a reset are safe side by side
- **WHEN** the files that never call `reset()` run on three workers next to data tests, three times over (`--workers=3 --repeat-each=3`)
- **THEN** every test passes in each round
- **proof:** manual (one-off suite property: the run is recorded in U2's report and read at Gate 2)

#### Scenario: Untagged tests run on desktop only
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test without `@phone` or `@both` in its title is listed under `desktop` and not under `phone`
- **proof:** unit

#### Scenario: Phone tests run on the phone only
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test with `@phone` in its title is listed under `phone` and not under `desktop`
- **proof:** unit

#### Scenario: Tests tagged both run in both projects
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test with `@both` in its title is listed once under `phone` and once under `desktop`
- **proof:** unit

#### Scenario: A phone-dependent test without a tag fails the guard
- **WHEN** the tag guard reads an e2e test that calls `posture()` or reads `isMobile`, `hasTouch` or the project name and carries neither `@phone` nor `@both`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: A test tagged phone and both fails the guard
- **WHEN** the tag guard reads an e2e test whose title carries both `@phone` and `@both`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: App is hydrated before tests interact
- **WHEN** a page is opened with the `open` helper
- **THEN** the helper resolves only after `html[data-hydrated]` is present
- **proof:** e2e

### Requirement: Test-only routes
`POST /__test/reset`, `POST /__test/seed` and `POST /__test/clock` SHALL exist only for e2e and answer 404 unless
`COOKING_HUB_TEST=1`. Reset SHALL delete every recipe, spot, spot tag, image, plan entry, shopping item and category
memory and restore exactly the starter tags. Seed SHALL insert the recipes (with tags, sections, an optional generated
image, explicit `createdAt`/`favouritedAt`), spots (status, score in hundredths, price, city, neighbourhood, address,
website, notes, spot tags, explicit `createdAt`, and `image: true` for the generated image or a `/mockups/…` path for
a stored fixture photo), plan entries, shopping items and category memory it is given and return their ids. Clock
SHALL set the server's "today" (or clear it with `null`). Each worker server SHALL keep its own clock.

#### Scenario: Test routes answer 404 without the test flag
- **WHEN** a test route handler runs while `COOKING_HUB_TEST` is not `1`
- **THEN** it responds 404 and changes nothing
- **proof:** unit

#### Scenario: Reset leaves an empty archive with the starter tags
- **WHEN** recipes and spots with spot tags and photos were seeded and the reset handler runs
- **THEN** no recipes, spots, spot tags, images, plan entries or shopping items remain and the tags are exactly the eight starter tags
- **proof:** unit

#### Scenario: Seed returns the ids of what it inserted
- **WHEN** the seed handler is called with two recipes, two spots, one plan entry and one shopping item
- **THEN** the response lists two recipe ids, two spot ids, one entry id and one item id, and those rows exist
- **proof:** unit

#### Scenario: Seeded spots carry their photos
- **WHEN** the seed handler is called with one spot with `image: true` and one with a `/mockups/` photo path
- **THEN** both spots have a stored image that `GET /images/<id>` serves with status 200
- **proof:** unit

#### Scenario: Test clock sets today
- **WHEN** the clock is set to 2026-03-04 and `today()` is read on the server
- **THEN** it returns `2026-03-04`, and after setting `null` it returns the real date again
- **proof:** unit

### Requirement: Package script
`npm run package` SHALL build the app and write `dist/rues-cooking-hub-<version>.tgz` plus
`dist/rues-cooking-hub-<version>.tgz.sha256`. The tarball SHALL hold one top-level directory
`rues-cooking-hub-<version>/` with `build/`, `migrations/`, the production `package.json`, the lockfile and production
`node_modules` (including sharp's prebuilt linux-x64 binaries).

#### Scenario: Package produces a verifiable tarball
- **WHEN** `npm run package` runs
- **THEN** `dist/` holds the tgz and a `.sha256` file that `sha256sum -c` accepts, and the tgz lists `build/`,
  `migrations/` and `package.json` under one top-level directory
- **proof:** unit

### Requirement: Harness declaration
`AGENTS.md` SHALL contain `## Harness` declaring proof `npm run proof`, proof-full `npm run proof:full`, run
`npm run dev` → http://localhost:5173, package, `ship: merge` and `release: tag`, followed by the e2e paragraph: the
projects and their `@phone`/`@both` tags, the per-worker server fixture with `.e2e/<port>.db` and the worker counts,
CI retries and traces, test flag, proxy header, `BODY_SIZE_LIMIT`, `data-hydrated` wait, reset-first, no fixed waits,
the `@smoke`/`@nightly` tiers and the nightly workflow, the `component` test project and the coverage commands.

#### Scenario: Harness declared with merge and tag policy
- **WHEN** `AGENTS.md` is read
- **THEN** its `## Harness` section lists `proof`, `proof-full`, `run`, `package`, `ship: merge` and `release: tag`, and the e2e paragraph follows, naming the tags, the per-worker fixture, the worker counts, CI retries and traces, no fixed waits, the tiers and nightly, the component project and the coverage commands
- **proof:** manual (documentation; checked by reading the file at Gate 2)

### Requirement: E2E failure diagnosis
In CI (`CI` set) Playwright SHALL retry a failed test once and keep its trace (`trace: 'retain-on-failure'`); locally it
SHALL not retry. A test that fails and then passes on its retry SHALL leave the run green and be reported as flaky; a
test that fails twice SHALL leave the run red.

#### Scenario: CI retries a failing e2e test once
- **WHEN** `playwright.config.ts` is loaded with `CI` set
- **THEN** `retries` is 1 and `use.trace` is `retain-on-failure`
- **proof:** unit

#### Scenario: Local e2e runs do not retry
- **WHEN** `playwright.config.ts` is loaded without `CI`
- **THEN** `retries` is 0
- **proof:** unit

#### Scenario: A test that passes on retry is flaky, not red
- **WHEN** a test that fails on its first attempt and passes on its second runs under the repo's CI retry setting
- **THEN** Playwright exits 0 and its JSON report marks the test `flaky`
- **proof:** unit

#### Scenario: A test red twice stays red
- **WHEN** a test that fails on both attempts runs under the repo's CI retry setting
- **THEN** Playwright exits non-zero and its JSON report marks the test `unexpected`
- **proof:** unit

### Requirement: E2E waits on conditions
E2E tests and helpers SHALL NOT use `waitForTimeout`, `networkidle` or a sleep (`setTimeout` inside a test or a
`page.evaluate`); they SHALL wait with auto-waiting assertions, `expect.poll`, a response wait or `stays()`. A check that
something does not happen SHALL hold its condition over an explicit window. E2E tests SHALL NOT measure time with
`Date.now` or `performance.now`. Tests that do not check motion SHALL turn motion off with `calm(page)`.

#### Scenario: No fixed waits in e2e
- **WHEN** every e2e test file and helper under `e2e/` is read
- **THEN** none contains `waitForTimeout`, `networkidle` or a `setTimeout` sleep (the fixture server's `?delay=` handler is server code and exempt)
- **proof:** unit

#### Scenario: No wall-clock timing in e2e
- **WHEN** every file under `e2e/` is read
- **THEN** none calls `Date.now` or `performance.now`
- **proof:** unit

#### Scenario: A condition that must not happen is held over a window
- **WHEN** a test calls `stays(<check>, <ms>)`
- **THEN** the helper polls the check for that window and fails as soon as it turns false
- **proof:** e2e

### Requirement: Test tags and tiers
A test whose title carries `@smoke` SHALL be a critical journey or the tarball runtime test; a test whose title carries
`@nightly` SHALL be a long matrix test (a loop over four or more viewport sizes). No test SHALL carry both. PR and push
runs SHALL skip `@nightly`; local `proof:full` and the nightly workflow SHALL run everything. The suite SHALL hold no
throw-away tests: no screenshot-only e2e and no e2e duplicate of a unit test.

#### Scenario: Critical journeys are tagged smoke
- **WHEN** `playwright test --list --grep @smoke` lists the suite
- **THEN** it lists "Scenario: Imported recipe reaches the list scaled and grouped" and "Scenario: Image upload from the form", the test that needs sharp from the tarball's `node_modules`
- **proof:** unit

#### Scenario: A test tagged smoke and nightly fails the guard
- **WHEN** the tag guard reads an e2e test whose title carries both `@smoke` and `@nightly`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: A size matrix without nightly fails the guard
- **WHEN** the tag guard reads an e2e test that sets the viewport inside a loop over four or more sizes and carries no `@nightly`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: Long matrix tests are tagged nightly
- **WHEN** `playwright test --list` lists the suite with `--grep @nightly` and with `--grep-invert @nightly`
- **THEN** "No horizontal page scroll from 320 to 1920" is listed only with `--grep @nightly`, and the overflow smoke only with `--grep-invert @nightly`
- **proof:** unit

#### Scenario: Throw-away tests are gone
- **WHEN** the repo's files are listed
- **THEN** `e2e/redesign-shots.test.ts`, `e2e/smoke.test.ts` and `e2e/test-routes.test.ts` are absent, while `src/routes/__test/test-routes.test.ts` and `src/routes/__mockups/redesign/redesign-guard.test.ts` are still there
- **proof:** unit

### Requirement: Component tests
Vitest SHALL run a second project, `component`, next to the node `unit` project: it SHALL render Svelte components in
Chromium through `vitest-browser-svelte` and `@vitest/browser-playwright` (the latter at the installed `vitest`
version), pick up `src/**/*.component.test.ts`, mock the `$app/*` modules a component imports, and run in
`npm run test:unit`, so `proof` runs it. The component project SHALL stay under about one minute.

#### Scenario: Component tests run in Chromium in proof
- **WHEN** `npm run test:unit` runs
- **THEN** the verbose output lists the `component` project's tests as passed, and a component test reports a Chromium user agent and a rendered, clickable component
- **proof:** component

#### Scenario: A component that imports app modules renders with mocks
- **WHEN** a component test renders a component that imports from `$app/navigation` or `$app/state`
- **THEN** it renders with the mocked modules, and a call the component makes to the mocked navigation is recorded
- **proof:** component

#### Scenario: A Svelte transition completes in a component test
- **WHEN** a component test toggles an element that has a Svelte `transition:` off
- **THEN** the element is removed from the DOM once the transition ends, without a fixed wait
- **proof:** component

#### Scenario: Component test packages move with vitest
- **WHEN** `package.json` and `package-lock.json` are read
- **THEN** the locked `@vitest/browser-playwright` and `@vitest/coverage-v8` versions equal the locked `vitest` version
- **proof:** unit

#### Scenario: The component project stays under a minute
- **WHEN** `npm run test:unit` runs after the last area unit has moved its tests
- **THEN** the `component` project's duration in the output is under about 60 s
- **proof:** manual (timing; read from the proof output at Gate 2)

### Requirement: Tests at the lowest tier
A scenario whose behaviour lives in one component SHALL be proven by a component test, one whose behaviour lives in a
server load, form action or pure function by a unit test; e2e SHALL keep journeys across pages, the runtime against the
tarball and behaviour that needs the whole app. An e2e file SHALL be deleted only after every behavioural scenario it
proved has its replacement passing (or is removed with a reason in its unit's ledger) and, for a file whose tests
moved down a tier, the coverage comparison shows no client line it covered left uncovered. CSS, geometry, motion,
timing and screenshot checks SHALL NOT be e2e tests; `e2e/layout-smoke.test.ts` SHALL check core pages for horizontal
overflow on both projects and for serious or critical axe violations, each exclusion naming rule, selector and reason.
Every scenario's proof line SHALL name the tier that holds its test.

#### Scenario: Core pages do not scroll sideways
- **WHEN** Home, Recipes, a recipe, the recipe form, Plan, List, Eating Out and a spot are opened on each project
- **THEN** none of them scrolls horizontally
- **proof:** e2e

#### Scenario: Core pages have no serious accessibility violations
- **WHEN** axe checks the same core pages
- **THEN** it reports no serious or critical violation outside the listed exclusions
- **proof:** e2e

#### Scenario: A replaced e2e file is deleted only after its replacement covers it
- **WHEN** an e2e file marked "moves" in design.md → Test disposition has been deleted or trimmed
- **THEN** every scenario it proved names a component or unit test that passes in `proof`, or is removed with a reason in the unit's ledger, and `coverage.md` shows no client line of that file's coverage left uncovered (server-tier replacements: a scenario mapping instead)
- **proof:** manual (cross-file evidence; Verify's scenario table and `coverage.md`, read at Gate 2)

#### Scenario: Journeys stay end to end
- **WHEN** `npm run proof:full` runs after the last area unit
- **THEN** its list output still shows the tests of `journey`, `plan-move`, `context-add`, `shell-guard` and `spots-filters`
- **proof:** manual (suite structure; read from the proof:full list output at Gate 2)

#### Scenario: Every scenario of the change names a passing test
- **WHEN** Verify collects every scenario of this change's delta specs
- **THEN** each `unit`, `component` or `e2e` proof line finds its test passed in the proof output, and the scenario table shows no gap
- **proof:** manual (Verify's Layer 2 table in `verification.md`)

### Requirement: Coverage evidence
`npm run coverage` SHALL run the `unit` and `component` projects with `@vitest/coverage-v8` and write a per-file report.
`npm run coverage:e2e -- <files>` SHALL build a separate sourcemapped build outside `build/`, run those e2e files
against it with Chromium JS coverage collected per test, and map it to source files; `scripts/coverage-diff.mjs` SHALL
compare two coverage files. None of them SHALL run in CI, the release build SHALL carry no sourcemaps, and baselines
SHALL hold repo-relative paths so a baseline from one worktree compares with a run in another.

#### Scenario: Raw Chromium coverage maps to source files
- **WHEN** the converter reads a recorded Chromium JS coverage file of a page served by the measurement build
- **THEN** it reports covered and uncovered lines per original `src/` file with a repo-relative path, not per bundled chunk
- **proof:** unit

#### Scenario: Coverage diff names lines lost by a replacement
- **WHEN** the diff script compares an e2e file's coverage with its replacement's coverage, and one line was covered only by the e2e file
- **THEN** it prints that source file and line and exits non-zero; with no such line it exits 0, also when the two files were written in different worktrees
- **proof:** unit

#### Scenario: The release build carries no sourcemaps
- **WHEN** `build/` is listed after `npm run build`
- **THEN** it holds no `.map` file
- **proof:** unit

#### Scenario: Coverage is not a CI gate
- **WHEN** every workflow under `.github/workflows/` is read
- **THEN** none runs `npm run coverage` or `coverage:e2e`
- **proof:** unit

#### Scenario: Unit and component coverage per file
- **WHEN** `npm run coverage` runs
- **THEN** it writes a per-file report under `coverage/` that lists `.ts` and `.svelte` files under `src/lib/`
- **proof:** manual (measurement tool; run once at Gate 2)

