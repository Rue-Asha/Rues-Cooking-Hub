## Why

Cooking-Hub's e2e suite (64 files, ~808 runs: every test in both projects, `workers: 1` on one shared server and
database, 10 `waitForTimeout`, 3 `networkidle`) dominates CI: the PR e2e step median on the homelab runner is ~2250 s
(~1184 s on `ubuntu-24.04` for pushes). A red run has no retry, trace or report, so a flake cannot be told from a
break; on 2026-12-09 the `tickets-pointer` PR went red under load while `main` stayed green. Geometry, CSS and timing
checks sit in 22 of the 64 files, and dialogs, a11y-floor, archive-states and import-states are red under load today.
This change rolls out the Creative-Archive pilot (PR #17, follow-ups PR #19) to this repo, reusing its decisions.

## What Changes

- **Check name (S1).** `ci.yml` job `ci` → `checks`, `gate.yml` job `ci` → `build-and-test`: the check becomes
  `checks / build-and-test`. File names, `release-tarball` and `security-baseline` stay; `release.yml` finds the push
  run by `--workflow ci.yml` and needs no change.
- **Diagnosis (S2, S3).** CI retries a failed test once with `trace: 'retain-on-failure'`; a red gate or nightly run
  uploads `playwright-report/` and `test-results/`. 3 workers in CI, 2 locally.
- **One server and database per worker (S4, S5).** `e2e/fixtures.ts` replaces `webServer`: port `PORT+workerIndex`,
  DB `.e2e/<port>.db`, env `COOKING_HUB_TEST`, `BODY_SIZE_LIMIT=16M`, `PROTOCOL_HEADER`, `E2E_APP_DIR`. CI pins
  `PORT=4800`. **BREAKING (suite):** `workers: 1` and the shared-DB assumption go.
- **No fixed waits (S6).** All `waitForTimeout`, `networkidle` and sleep-in-`evaluate` waits are replaced; a guard keeps
  them out.
- **One project per test, tags and tiers (S7, S8).** Desktop by default, `@phone` / `@both` route to the phone project,
  `@smoke` marks critical journeys, `@nightly` long matrices; a guard enforces the rules. **BREAKING (suite):** ~400
  device-independent runs stop running twice; a11y-floor's `testIgnore` goes.
- **Nightly (S9).** `nightly.yml`, cron 04:17 UTC plus `workflow_dispatch`, runs everything including `@nightly`.
- **Cut geometry, CSS, motion and throw-away e2e (S10, S14).** `redesign-shots`, `smoke`, `test-routes`,
  `fingerprint`, `nav-fit`, `phone-bar`, `overlay-motion`, `transitions`, `archive-motion`, `recipe-motion`,
  `spots-hero`, `chrome-cursor`, `spots-shell` go; geometry leaves the 22 files; `e2e/layout-smoke.test.ts` (overflow
  on both projects) and `@axe-core/playwright` on core pages replace them. Today's reds keep their behaviour (focus
  trap and return, deep-list back, 100 recipes usable) without time budgets.
- **Component tier (S11).** `vitest-browser-svelte` and `@vitest/browser-playwright` 5.0.5 (lockstep with vitest
  5.0.5) as a `component` Vitest project; behaviour that lives in one component or one load/action moves down a tier.
- **Coverage evidence (S12).** `npm run coverage`, `npm run coverage:e2e`, `scripts/coverage-diff.mjs`; not a gate.
- **Specs follow tests (S13).** Every `proof:` line is kept or migrated; `component` becomes a proof tier.
- **Docs (S15).** `docs/release.md` and `AGENTS.md` `## Harness` describe the new suite and check.
- **Ruleset swap (S16, ⚠ live, ship time).** Ruleset 25563035's required `ci / ci` becomes `checks / build-and-test`.
- **Release (S17).** 0.4.0 → 0.4.1 in this change; tag `v0.4.1` after the merge.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `harness`: per-worker isolation, projects and tags, diagnosis, no fixed waits, tiers, component tests, lowest-tier
  rule, coverage evidence; test-route scenarios move to unit (written at planning).
- `release`: check name, report upload, nightly workflow, runbook, ruleset swap, version 0.4.1 (written at planning).
- Written by the build units as their area moves (design.md → D3): `archive`, `recipe-detail`, `tags` (U4);
  `recipes`, `recipe-import`, `ingredients` (U5); `meal-plan`, `shopping-list` (U6); `eating-out` (U7); `navigation`,
  `design-system`, `home` (U8); cross-capability ledger rows applied by U9. `runtime` gets no delta: "Healthy server answers 200" (`healthz`, recreated in `e2e/harness.test.ts`) and the CSRF scenario keep their tests (ledger U8).

## Impact

- Tests: `playwright.config.ts`, new `e2e/fixtures.ts`, `e2e/harness.test.ts`, `e2e/layout-smoke.test.ts`, every
  `e2e/*.test.ts`, `e2e/helpers.ts`; new `scripts/{e2e-server.ts,e2e-server.test.ts,e2e-config.test.ts,e2e-tags.test.ts,workflows.test.ts,coverage.test.ts,e2e-coverage.mjs,coverage-diff.mjs}`;
  `vite.config.ts` (projects, coverage); `src/lib/testing/component.ts`; component and unit tests next to the code.
- CI: `ci.yml`, `gate.yml`, new `nightly.yml`, new `.github/actionlint.yaml`; `release.yml` untouched.
- Dev dependencies only: `vitest-browser-svelte`, `@vitest/browser-playwright`, `@vitest/coverage-v8`,
  `@axe-core/playwright`.
- Docs: `docs/release.md`, `AGENTS.md`, `README.md` (e2e paragraph), `openspec/config.yaml`.
- GitHub: ruleset 25563035 (ship time, Rue's go). App code: none, unless a behavioural test proves it broken (S14 edge).

## Non-Goals

- Rulesets of Creative-Archive, Notes-Archive and Arcade, and the general rulesets follow-up.
- The flow-skill chore in `~/.agents`; Rue-Asha.github.io; Homelab-Managment's runner port scheme; Design-System; the
  ci repo (gate and nightly stay local copies).
- Splitting `build-and-test` into jobs, visual regression, mutation testing, upgrading Svelte/Vite/Vitest (component
  deps lockstep only), npm or browser caching, editing archived spec copies, narrowing PR runs to `@smoke`.
- App code changes beyond what a red behavioural test proves broken; fixing axe findings (excluded per rule, P9).
- The open `tickets-pointer` PR #15 and the dependabot PRs (re-run or rebased afterwards).

## Appetite

1–2 weeks across the four rollout repos in parallel; for this repo about 4–5 working days in four build waves, S11
moves stop once the S18 proxy is met (design.md → D6).

## Done criteria

- [ ] PR runs show `checks / build-and-test`; `playwright.config.ts` has `retries: 1` in CI; a red run carries the
      `playwright-report` artifact (report and traces).
- [ ] `e2e/fixtures.ts` gives every worker its own port and DB; `rg 'waitForTimeout|networkidle' e2e` is empty; the tag
      guard is red on an untagged phone test (its inline sample) and green on the suite.
- [ ] `nightly.yml` dispatched once on `main`, green.
- [ ] dialogs, a11y-floor, archive-states and import-states are green or retired; local `proof:full` green; the PR's
      CI run green.
- [ ] `docs/release.md` names `checks / build-and-test`; `v0.4.1` tagged, the release run green (check-tag, publish,
      bump).
- [ ] `gh api repos/Rue-Asha/Rues-Cooking-Hub/rulesets/25563035` lists `checks / build-and-test` and the three
      `security-baseline / …` contexts, no `ci / ci`.
- [ ] After merge, the PR e2e step median ≤ 400 s and run p90 ≤ 20 min over 5 PRs on homelab (manual).
- [ ] `openspec validate --strict` clean; Verify reports 0 scenario gaps; `coverage.md` has a row per replaced file.
