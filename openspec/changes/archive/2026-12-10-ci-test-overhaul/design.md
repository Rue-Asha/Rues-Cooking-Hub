## Context

Rollout of the Creative-Archive pilot (`origin/main` 22beba3, archive `openspec/changes/archive/2026-12-09-ci-test-overhaul/`,
follow-ups PR #19) to Cooking-Hub. Today: 64 e2e files (+ `helpers.ts`, `fixture-server.ts`, `worst-case.ts`), ~808
runs in two projects (a11y-floor `testIgnore`d on phone), `workers: 1` against one `webServer` and one DB reset through
`/__test/*`, 10 `waitForTimeout`, 3 `networkidle`, 10 more `setTimeout` sleeps inside `page.evaluate`/`new Promise(setTimeout)`, 14
files that open `.e2e/${PORT}.db` directly, geometry in 22 files. Specs carry 460 `proof:` lines (286 e2e). PR e2e
median on homelab ~2250 s. Vitest 5.0.5, Vite 8.3.4, Svelte 5.57.2, Kit 3.1.0, Playwright 1.64.1, version 0.4.0
(tags up to `v0.4.0`). Ruleset 25563035 requires `ci / ci` plus three `security-baseline / …` contexts, strict.

## Goals / Non-Goals

**Goals:** S1–S18 of scope.md for this repo: diagnosable CI, per-worker isolation, one project per test, no fixed
waits, tiers and nightly, geometry/CSS/motion cut, today's reds fixed, component tier, specs that point at real tests,
the ruleset swap and a v0.4.1 release that proves the publish path under the new check.

**Non-Goals:** see proposal → Non-Goals.

## Decisions

Pilot decisions apply unchanged by reference (scope → Decisions): pilot scope decisions 1–13, and pilot design
P3 (`component` proof tier), P4 (tags are title suffixes, proof lines name tests without tags), P5 (local `proof:full`
runs everything), P6 (gate/nightly pass `--reporter=list,html`), P7 (pure, unit-tested worker-server helpers in
`scripts/e2e-server.ts`), P8 (guards read the real suite via `--list`, static rules on inline samples), P9 (axe
exclusions per rule and selector instead of app fixes), P11 (`workers: 2` fallback in CI at ship if homelab chokes),
P12 (spike fallback: node `component` project with `svelte/server`). Pilot decision 14 (no bump, no tag) is overridden.
PR #19's fixes are part of the template: `test.slow()` on large uploads, 60 s component timeout where needed, the CI
`PORT` pin, `expect.poll` instead of sleeps in a11y-floor, report upload in nightly.

Repo decisions:

- **D1 Wave 1 is three disjoint units.** U1 CI workflows and runbook (`.github/**`, `docs/release.md`); U2 the e2e
  contract (config, fixtures, tags, guards, waits, throw-away files: it alone touches every e2e file); U3 the component
  spike plus coverage tooling (the only `package.json`/`vite.config.ts` owner in wave 1). U2 does what the pilot split
  over U2 and U4, because tags, import swap and waits all edit the same 64 files. If U2 runs long, the orchestrator
  hands its waits task to a fixer on the same branch (pilot R-mitigation).
- **D2 Area units by capability.** Wave 2: U4 archive and recipe page, U5 recipe form and import, U6 plan and list.
  Wave 3: U7 Eating Out, U8 shell, design-system, navigation, home. Each owns its e2e files (Test disposition) and its
  capabilities' delta specs, so file sets and delta files are disjoint within a wave. U9 (wave 4, alone) finishes.
- **D3 Delta ownership (pilot P2).** `harness` and `release` deltas are written now. Afterwards only U3 may edit the
  harness delta (spike fallback only). Area units write the deltas of the capabilities they own (D2, S13 table); a
  scenario in another capability goes into their ledger, and U9 applies every outstanding ledger row.
- **D4 Shared e2e files.** U2 owns `e2e/fixtures.ts`, `e2e/helpers.ts`, `e2e/worst-case.ts` and
  `e2e/fixture-server.ts` in wave 1. In wave 2 nobody edits them: a unit that needs a helper writes it in its own test
  file. U8 owns `helpers.ts` in wave 3 and removes the helpers no test uses any more (e.g. `carriedName`,
  `placeholderRoom`, `makeLong`, `phoneBar`). `fixtures.ts` is frozen after wave 1.
- **D5 `setTimeout` sleeps count as fixed waits (scope S6, Gate 1).** The wait guard also fails on a `setTimeout`
  sleep in an e2e test file or helper (`fixture-server.ts`'s `?delay=` handler is server code and exempt). U2 owns the
  guard and replaces all 10 sleeps in wave 1, since the guard must be green when U2 merges: `dialogs.test.ts:239,248,310,326`,
  `plan-phone.test.ts:43,69`, `context-add.test.ts:67`, `wake-lock.test.ts:80`, `import-states.test.ts:101`,
  `spots-filters.test.ts:71`. The area units that later own those files (U4–U8) must not bring a sleep back.
- **D6 S11 stop rule and the S18 proxy.** S18 can only be measured on homelab after merge, so U2 records a local
  proxy: the e2e wall time of today's suite (`workers: 1`, both projects) and of the new suite (`--workers=3
  --grep-invert @nightly`), same machine, under the flock. Target ratio new/old ≤ 400/2250 ≈ 0.18. U4–U6 do their
  "moves" heaviest file first (per-file duration from a JSON report). After wave 2 merges, the orchestrator measures
  again: if the ratio is met, U7 and U8 do their cuts and S14 work but skip their "moves" tasks (scope S11 edge); the
  skipped moves are listed as split-off.
- **D7 S14 reds without budgets.** dialogs: focus trap/return and close-every-dialog stay behavioural, split per dialog
  (or carried by component tests of `Sheet`/`Menu` plus one e2e per cross-page dialog), no `test.setTimeout(90_000)`;
  the bottom-sheet-at-844 check is cut. a11y-floor: only "No horizontal page scroll from 320 to 1920" stays, `@nightly`;
  target sizes, focus-not-obscured sizes and reduced-motion CSS are cut. archive-states: "A hundred recipes stay usable"
  and the deep-list back stay with no time budget; "Long titles and many tags stay in the layout" is cut. import-states:
  "three widths" is cut; the long-link and failed-import-alert tests stay without sleeps.
- **D8 Ports.** Unit n runs e2e with `PORT=5600+10·n` (a run takes `PORT … PORT+workers−1`); CI pins `PORT=4800` in
  gate and nightly. A replaced worker gets a higher `workerIndex`, so a red local run with many restarts can climb into
  the next unit's or repo's range; `assertPortFree` turns that into a loud failure naming the port (scope S5 edge,
  Gate 1). Every local `proof:full` runs as `flock ~/.cache/flow/proof-full.lock npm run proof:full`.
- **D9 Version 0.4.1.** Scope S17 fixes a patch bump (track default would be minor); the retitled version test and the
  release delta go with it (U9).
- **D10 `release.yml` stays.** `check-tag` finds the push run by `--workflow ci.yml --event push --commit`, never by
  job or check name, so the S1 edge needs no change; the v0.4.1 tag proves it (S17).
- **D11 `@smoke`** marks `journey.test.ts` and "Scenario: Image upload from the form" (sharp from the tarball), as in
  the pilot.
- **D12 Existing proof gaps.** 8 proof lines name tests that do not exist under that name (archive "Total time label";
  navigation "Search action focuses the field"; recipe-detail "Scale control updates the ingredients", "Invalid scale
  value is rejected", "Planned recipe shows no planned status"; recipes "Draft survives a reload", "Save and discard
  clear the draft", "Imported preview survives a reload"). Their owner points the line at the test that proves it
  (`e2e ("<name>")`) or writes it at the lowest tier.

## Contracts

- **Tags** (U2 sets them): `@phone`, `@both`, `@smoke`, `@nightly` as title suffixes (P4); `test.describe('… @phone')`
  for a whole block. No `test.skip(info.project.name …)` and no `testIgnore` remain.
- **Worker fixture** (U2, frozen after wave 1): `e2e/fixtures.ts` exports `test` (worker fixture
  `server: { port: number; db: string }`, auto, 60 s timeout; `baseURL` overridden to it) and re-exports `expect`.
  Tests that read the DB use `server.db` instead of `.e2e/${port}.db`. With `E2E_COVERAGE=<dir>` the `page` fixture
  records `page.coverage` JS coverage to `<dir>/<testId>-<project>.json` (pilot contract).
- **Server helpers** (U2): `scripts/e2e-server.ts` exports `workerPort`, `workerDb`, `removeStaleDb`, `assertPortFree`,
  `serverEnv` (Cooking-Hub env: `PORT`, `DATABASE_PATH`, `COOKING_HUB_TEST=1`, `PROTOCOL_HEADER=x-forwarded-proto`,
  `BODY_SIZE_LIMIT=16M`), `waitForHealthy`, `startServer(port, db, appDir?)`.
- **E2E helpers** (U2): `open`, `calm`, `reset`, `seed`, `setToday` keep their signatures; new
  `stays(check: () => Promise<boolean> | boolean, ms: number)` in `helpers.ts`.
- **Component tests** (U3 creates, U4–U8 use read-only): `src/**/*.component.test.ts` next to the component; project
  `component`; `src/lib/testing/component.ts` is setup file and helper (`render`, mocked `navigation`, `forms`,
  `appPage`). Extra mocks go into the test file via `vi.mock`, never into the shared helper. One file per component,
  owned by the unit whose e2e file is about it; another unit writes `<Component>.<topic>.component.test.ts`.
- **Coverage commands** (U3): `npm run coverage -- <filters>` → `coverage/coverage-final.json`;
  `npm run coverage:e2e -- <e2e files>` → `coverage-e2e/coverage-final.json` mapped to repo-relative `src/` paths;
  `node scripts/coverage-diff.mjs <e2e.json> <unit.json>` exits 1 and lists lines covered only by the first.
  Baselines are kept outside the repo, in the unit's scratchpad.
- **Ledger** (U2, U4–U8): `openspec/changes/ci-test-overhaul/ledger/U<n>.md` with
  `| capability | requirement | scenario | old proof | new proof or "removed: <reason>" | test (file › name) |` for every
  scenario whose evidence changed in a capability the unit does not own, plus `## Coverage`
  `| replaced e2e file | e2e lines covered | lost after replacement | verdict |` for each moved file (server-tier moves:
  the scenario mapping). U9 merges the Coverage sections into `coverage.md`.
- **Group deltas** (pilot contract): MODIFIED copies the whole requirement from `openspec/specs/<cap>/spec.md`,
  changes only proof lines, drops removed scenarios (reason in the unit's report or ledger); a requirement left without
  a scenario goes under REMOVED with Reason and Migration. `openspec validate ci-test-overhaul --strict` after each edit.

## Test disposition

"keep" files only get U2's mechanical changes (import, tags, waits, `server.db`). "trim" removes geometry, CSS, motion
and timing checks and keeps behaviour. "moves" = candidates for the component/unit tier (S11, D6); the unit decides
test by test and deletes or trims the file only after coverage evidence. "cut" = file deleted after its behavioural
assertions moved (S10).

| e2e file | owner | end state |
|---|---|---|
| `redesign-shots`, `smoke`, `test-routes` | U2 | cut: hydration → `e2e/harness.test.ts`; reset/seed/photos → unit `src/routes/__test/test-routes.test.ts` (renamed to the scenario titles); redesign-shot scenarios → ledger/U2 (removed) |
| `healthz` | U2 | keep; "the e2e server uses its own database" → `e2e/harness.test.ts` ("Each worker gets its own server and database") |
| `archive-motion`, `recipe-motion` | U4 | cut (motion); filtering stays proven by `archive-filters` |
| `archive-states` | U4 | trim (S14, D7); moves: tag collapse → `FilterBar` component |
| `archive`, `featured` | U4 | trim (clamp CSS, featured photo carry); moves: rows → `RecipeCard`, stack → `FeaturedStack` components; swipe stays `@phone` e2e |
| `cook-view`, `tags-states` | U4 | trim (side by side at 768, wrapping) |
| `archive-filters`, `recipe-page`, `wake-lock`, `tags` | U4 | keep |
| `recipe-form` | U5 | trim (line/section/dialog animations); moves: parse preview, lines and sections, Enter adds a line, defaults, tag suggestions → `RecipeForm`/`SectionsEditor`/`TagInput` components; leave guards and beforeunload stay e2e |
| `form-states`, `import-states` | U5 | trim (S14, D7: three widths, sticky-bar geometry; 50 lines usable without the 90 s budget) |
| `recipe-image`, `import` | U5 | trim (swap/rise-in animations); uploads and import flows stay e2e |
| `recipe-edit`, `images`, `journey` | U5 | keep (`journey` `@smoke`) |
| `list-check`, `list-states` | U6 | trim (slide-in, thumb sizes, wrapping, page-end glide); moves: item states → `Item` component |
| `plan-phone`, `plan-states`, `plan-entries`, `plan` | U6 | trim (compact days, menus clear of the bar, five-entry matrix, scroll-clamp glide, charcoal row); moves: picker and slot states → `RecipePicker`/`Slot` components |
| `plan-add`, `plan-copy`, `plan-move`, `list`, `list-add`, `list-plan` | U6 | keep |
| `spots-hero`, `spots-shell` | U7 | cut (motion, fingerprint render; behaviour proven by the other spot files) |
| `spots-card` | U7 | trim (clamp, grid fit); moves: → `SpotCard` component |
| `spots-form`, `spots-form-errors`, `spots-rank` | U7 | moves: score field, price clearing, score validation → `SpotForm`/`ScoreField` components or unit; ranks → unit if pure |
| `spots-filters` | U7 | trim (placeholder at every width) |
| `spots-delete`, `spots-edit`, `spots-form-guard`, `spots-list`, `spots-page`, `spots-visit` | U7 | keep |
| `fingerprint`, `chrome-cursor`, `nav-fit`, `overlay-motion` | U8 | cut; "App pages load nothing from other origins" → `e2e/layout-smoke.test.ts` |
| `phone-bar`, `transitions` | U8 | cut; behaviour (pills and add named, current pill, bar hides while a field has focus, tablet width uses phone posture, navigation works without View Transitions) → `nav.test.ts` (`@phone` where needed) |
| `a11y-floor`, `dialogs` | U8 | trim (S14, D7) |
| `nav` | U8 | trim (opaque card, content/focus under the bar); "One Main navigation at every width" `@nightly` |
| `home`, `home-states`, `home-spots` | U8 | trim (hero name carry, long titles, column counts); moves: dashboard states → route component tests |
| `icons` | U8 | moves: → unit test on `static/` and `src/app.html` |
| `header`, `context-add`, `shell-guard`, `healthz` | U8 | keep |
| `e2e/layout-smoke.test.ts` | U8 | new: overflow `@both` + axe on core pages |
| `e2e/harness.test.ts` | U2 | new |

Cut: 13 files (U2 3, U4 2, U7 2, U8 6), plus whatever the moves empty.

## Proof-line assignment (S13)

Every `proof:` line in `openspec/specs` (460) is owned by the unit that owns its capability's delta; lines whose test
stays unchanged are "kept" and need no edit.

| capability | lines (unit / e2e / manual) | owner |
|---|---|---|
| harness | 13 (4 / 4 / 5) | planning delta; tests U2, U3 |
| release | 11 (1 / 0 / 10) | planning delta; tests U1, U9 |
| archive, recipe-detail, tags | 45, 33, 10 | U4 |
| recipes, recipe-import, ingredients | 44, 23, 11 | U5 |
| meal-plan, shopping-list | 42, 43 | U6 |
| eating-out | 83 | U7 |
| navigation, design-system, home, runtime | 35, 37, 22, 8 | U8 |

Cross-owner tests: `recipe-form` proves 1 `tags` and 1 `runtime` scenario, `plan-phone` and `list-check` 1
`design-system` scenario each, `redesign-shots` 3 `design-system` scenarios, `test-routes` 4 `harness` scenarios: their
units write ledger rows, U9 applies them (D3). D12 lists the 8 gaps.

## Risks / Trade-offs

- [R1 Homelab overload at 3 workers × 4 repos] → P11 fallback at ship; S18 measured per repo, not concurrently.
- [R2 Appetite] → D6 stop rule; U2 is the critical path (D1 split-off).
- [R3 Hidden coupling under parallelism (shared clock, fixed ids, seeds from other files)] → per-worker server and
  clock; U2 runs `--workers=3 --repeat-each=3` on the no-reset files and the whole suite before it reports.
- [R4 Desktop-default drops phone runs a scenario needs] → U2's tagging rule: phone-only skips become `@phone`,
  posture branches `@both`; the guard catches untagged phone-dependent tests; it reports phone/desktop counts before
  and after.
- [R5 Ruleset swap blocks or opens main] → exact JSON, GET before/after, rollback JSON in docs/release.md; swap only
  with the new check green.
- [R6 Spike] → vitest 5.0.5 is the pilot's version; P12 fallback.

## Migration Plan

Ship policy `merge`, `release: tag`, live flag for S16. Ship order: PR → `checks / build-and-test` green → Rue's go →
ruleset swap (GET/PUT/GET) → merge → tag `v0.4.1` → release run → nightly dispatch → 5-PR measurement. Rollback: revert
the merge and PUT the "before" ruleset JSON from docs/release.md.

## Post-merge checklist

Not build units. U1 writes them into `docs/release.md` as the runbook; Verify copies this list into `verification.md`.

1. ⚠ live, before the merge, only with Rue's go and only when the PR's `checks / build-and-test` is green (S16). gh
   OAuth scope: `repo` (classic token; Rue's token has it) with admin on the repo. Evidence: both GET outputs.
   - GET before: `gh api repos/Rue-Asha/Rues-Cooking-Hub/rulesets/25563035 --jq '[.rules[] | select(.type=="required_status_checks") | .parameters.required_status_checks[].context]'`
     → `["ci / ci","security-baseline / workflow-lint","security-baseline / secret-scan","security-baseline / dependency-review"]`
   - Write `~/.cache/flow/Rues-Cooking-Hub/ruleset-25563035.json` (file-write tool, outside the repo):
     ```json
     {
       "name": "main",
       "target": "branch",
       "enforcement": "active",
       "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
       "bypass_actors": [],
       "rules": [
         { "type": "deletion" },
         { "type": "non_fast_forward" },
         {
           "type": "required_status_checks",
           "parameters": {
             "strict_required_status_checks_policy": true,
             "do_not_enforce_on_create": false,
             "required_status_checks": [
               { "context": "checks / build-and-test", "integration_id": 15368 },
               { "context": "security-baseline / workflow-lint", "integration_id": 15368 },
               { "context": "security-baseline / secret-scan", "integration_id": 15368 },
               { "context": "security-baseline / dependency-review", "integration_id": 15368 }
             ]
           }
         }
       ]
     }
     ```
   - PUT: `gh api -X PUT repos/Rue-Asha/Rues-Cooking-Hub/rulesets/25563035 --input ~/.cache/flow/Rues-Cooking-Hub/ruleset-25563035.json`
   - GET after (same command as before) → `["checks / build-and-test","security-baseline / workflow-lint","security-baseline / secret-scan","security-baseline / dependency-review"]`.
     If the PUT fails or the GET differs: stop, nothing is merged; rollback = the same PUT with `ci / ci` in place of
     `checks / build-and-test`.
2. ⚠ Merge (shipper, `gh pr merge <n> --merge`), then wait for the `ci` push run on `ubuntu-24.04` to go green.
3. ⚠ S17: `git tag -a v0.4.1 <merge-sha> -m "v0.4.1"`, `git push origin v0.4.1` (Rue or the orchestrator), then
   `gh run list --workflow release.yml --branch v0.4.1` and `gh run watch <id>`: `check-tag`, `publish`, `bump` green,
   release holds `rues-cooking-hub-0.4.1.tgz` + `.sha256`. A `check-tag` miss is a ship-time fixer finding (S1 edge).
4. ⚠ S9: `gh workflow run nightly.yml --ref main --repo Rue-Asha/Rues-Cooking-Hub`; the run is green and lists the
   `@nightly` tests as passed. Red does not block PRs; it goes to a fixer.
5. Read-only S18, after the next 5 merged PRs, not while the other rollout repos' PRs run: e2e step median ≤ 400 s
   and run p90 ≤ 20 min from `gh run view <id> --json jobs`. Above 400 s: next lever S11 moves, then P11.
6. Open PRs (#15 `tickets-pointer`, dependabot) need a merge of `main` or a rebase to report `checks / build-and-test`
   (scope Non-goal: not part of this change).

## Open Questions

None. Gate 1 (2026-12-09) took A1 into scope S6 (D5).

## S11 spike result

Resolved, no fallback needed (P12 stays unused).

- Versions: `vitest` 5.0.5, `@vitest/browser-playwright` 5.0.5, `@vitest/coverage-v8` 5.0.5 (all pinned to the same
  locked version; a plain `npm i -D` pulled 5.1.2 for all three, so install with an explicit `@5.0.5`),
  `vitest-browser-svelte` ^3.1.0 (3.1.0). `package.json` ranges are `^5.0.5`.
- Config: `vite.config.ts` `test.projects` `unit` (today's includes minus `src/**/*.component.test.ts`) and
  `component` (`browser.provider: playwright()`, Chromium headless, setup file `src/lib/testing/component.ts`), as in
  the pilot. Kit 3 and `#lib` imports need nothing extra; `$app/*` is mocked in the setup file.
- Run time: the three probe tests take about 2 s inside the `component` project (1.2 s first test, browser start
  included); `npm run proof` (433 tests, 43 files) 13.7 s of vitest, `npm run coverage` 21 s wall.
- Pilot learning carried over: a component test that renders an image route opens the app DB, so stub the `img` src.
