verified-at: d6c9229

## Layer 1: `PORT=5320 VITEST_MAX_WORKERS=4 npm run proof:full` (exit 0)

```
 Test Files  67 passed (67)
      Tests  558 passed (558)
  265 passed (2.2m)
```

Playwright: 265 passed (222 desktop, 43 phone), no flaky or skipped. `@nightly` ran: 2 tests (a11y-floor "No horizontal page scroll from 320 to 1920", nav "One Main navigation at every width"), both desktop, 0 phone.

## Layer 2: spec coverage

Proof types: unit 86 passed / 0 gap; component 45 passed / 0 gap; e2e 76 passed / 0 gap; manual 32. Total 239 scenarios, 0 gaps (new: navigation "Navigation inside one area skips the page transition", component).

| Capability | passed (unit/component/e2e) | gap | manual |
|---|---|---|---|
| archive | 31 | 0 | 2 |
| design-system | 11 | 0 | 4 |
| eating-out | 28 | 0 | 1 |
| harness | 42 | 0 | 9 |
| home | 9 | 0 | 0 |
| ingredients | 1 | 0 | 0 |
| meal-plan | 22 | 0 | 0 |
| navigation | 11 | 0 | 3 |
| recipe-detail | 14 | 0 | 2 |
| recipe-import | 1 | 0 | 0 |
| recipes | 19 | 0 | 0 |
| release | 12 | 0 | 10 |
| shopping-list | 3 | 0 | 1 |
| tags | 3 | 0 | 0 |

Every non-manual `proof:` line resolved to a test listed as passed in the Layer 1 output (including the reworded Top spots, servings, spot tag field, Area change and hero proof lines) (name from the proof line, else `Scenario: <title>`).

### Manual rows

| Scenario | proof |
|---|---|
| archive: Featured matches the signed-off hi-fi | manual (visual judgement by Rue at gate 7) |
| archive: Filter gliding looks smooth | manual (visual judgement by Rue) |
| design-system: Press states show on an iPhone | manual (real iPhone: Playwright's WebKit does not reproduce iOS Safari's `:active` rule) |
| design-system: Icon reads at small sizes | manual (visual judgement at gate 5) |
| design-system: WCAG 2.2 AA review passes | manual (review at gate 7) |
| design-system: Rue signs off wireframes and hi-fi | manual (human gate) |
| eating-out: Spot photo carries over smoothly | manual (visual judgement by Rue at Gate 2) |
| harness: Proof prints test names and passes | manual (infrastructure; proven by running it, its output is the evidence every other unit relies on) |
| harness: Proof fails on a failing check | manual (infrastructure; proven once in U1 with a deliberate raw colour and a deliberate vendored edit, then reverted) |
| harness: Tests without a reset are safe side by side | manual (one-off suite property: the run is recorded in U2's report and read at Gate 2) |
| harness: Harness declared with merge and tag policy | manual (documentation; checked by reading the file at Gate 2) |
| harness: The component project stays under a minute | manual (timing; read from the proof output at Gate 2) |
| harness: A replaced e2e file is deleted only after its replacement covers it | manual (cross-file evidence; Verify's scenario table and `coverage.md`, read at Gate 2) |
| harness: Journeys stay end to end | manual (suite structure; read from the proof:full list output at Gate 2) |
| harness: Every scenario of the change names a passing test | manual (Verify's Layer 2 table in `verification.md`) |
| harness: Unit and component coverage per file | manual (measurement tool; run once at Gate 2) |
| navigation: Page transition looks calm | manual (visual judgement by Rue) |
| navigation: Top bar looks like the signed-off hi-fi | manual (visual judgement by Rue at gate 7) |
| navigation: Phone bar respects the safe areas | manual (real hardware: Playwright cannot emulate safe-area insets) |
| recipe-detail: Shared photo looks smooth | manual (visual judgement by Rue at gate 7) |
| recipe-detail: Cooking from the phone reads well | manual (real hardware and kitchen use, Rue at gate 7) |
| release: CI is green on the change's PR | manual (runs on GitHub; the change's own PR shows the checks green) |
| release: A red CI run has a downloadable trace | manual (runs on GitHub; read from the first red run after the change, otherwise from the workflow at Gate 2) |
| release: Push to main runs on a GitHub-hosted runner | manual (runs on GitHub after the merge; the run's job page shows the runner) |
| release: Superseded PR run is cancelled | manual (runs on GitHub; seen when a fixer pushes to the change's own PR, otherwise read from the concurrency block) |
| release: E2E runs against the unpacked tarball | manual (runs on GitHub; read from the change's PR run log) |
| release: PR e2e step is under 400 seconds | manual (post-merge measurement over 5 PRs; read-only `gh run view` timings) |
| release: Runbook lists the outward steps | manual (documentation; checked by reading the file at Gate 2) |
| release: Release v0.4.1 published | manual (runs on GitHub after the ship-time tag push) |
| release: Nightly ran green once | manual (runs on GitHub; `gh workflow run nightly.yml --ref main` after the merge, result in the Actions tab) |
| release: Ruleset requires the new check | manual (live GitHub setting; GET before and after the swap at ship time, output in verification.md) |
| shopping-list: Ticking off one-handed feels right in the shop | manual (real hardware and feel, Rue at gate 7) |

## Manual checklist (Gate 2)

Start: `npm run dev` → http://localhost:5173

- Visual (Rue): archive featured vs hi-fi, filter glide, spot photo carry-over, page transition, top bar vs hi-fi, shared recipe photo, icon at small sizes.
- Real device: iPhone press states, phone bar safe areas, cooking from the phone, one-handed ticking in the shop.
- Read at Gate 2: harness rows (proof output names, component project under a minute, journeys end to end, e2e replacement vs `coverage.md`, coverage per file), runbook and harness docs, WCAG review, wireframe/hi-fi sign-off.
- After merge on GitHub: CI green on the PR, trace artifact on red, GitHub-hosted runner, cancelled superseded run, e2e against tarball, e2e step under 400 s, release v0.4.1, nightly run green once, ruleset requires the new check.

## Diffstat vs origin/main

```
 src/routes/(app)/recipes/new/form/defaults.test.ts |   21 +
 .../recipes/new/form/new-form.component.test.ts    |   37 +
 src/routes/__test/test-routes.test.ts              |   42 +-
 vite.config.ts                                     |   41 +-
 142 files changed, 8852 insertions(+), 4969 deletions(-)
```

Round 3 (closing): after the last fix commit d6c9229 (one component test leg, one Reason text, one viewport reset) the full `PORT=5320 VITEST_MAX_WORKERS=4 npm run proof:full` ran again on that tip: exit 0, 67 files / 559 unit and component tests passed, 265 e2e passed (2.6 min), no flakes. Layer 2 is unchanged from round 2 (239 scenarios, 0 gaps, 32 manual).

## Review

Fresh-context review, two rounds. No correctness bugs in either.

Round 1 (diff origin/main...flow/ci-test-overhaul), 18 findings, fixed in 17cd29d to 264aa63:
- nav.test.ts looked for "+" inside a Main navigation inside the pill list and could never fail; it now looks for the Add recipe link in the pill track (mutation-checked).
- Lost coverage added: layout same-area early return and viewTransition call, `navigation.complete` awaited, hero names carried once and handed off on the recipes page and Home, spot new/edit pages load spot tags, each broken on purpose and watched red.
- Guards tightened with inline red samples: port exactly 4800 and clear of other pins, nightly cron `17 4 * * *`, `--event push`, no testIgnore, late external requests in the origin tests.
- Component tests tightened: servings field holds 2, Today is the Wednesday region, long names checked at 320 px, top spots take the first three, restored draft is saved.
- 22 in-spec `**Reason**` blocks for dropped scenarios and SHALLs left without a scenario; new scenario "Navigation inside one area skips the page transition"; coverage.md rows for chrome-cursor, overlay-motion, nav-fit; the missing `runtime` delta is explained in the proposal.

Round 2 (scoped to the fix commits), 2 minor findings plus a viewport note, fixed in d6c9229: second leg for the same-area test (/recipes to /recipes/new, mutation-checked), stale shopping-list Reason text, viewport reset in Item.component.test.ts.

Open at Gate 2: 32 manual rows (look, motion, real devices, post-merge GitHub checks), the "Phone bar" and "Eating Out list" Reason lists came from the ledger and may miss SHALL sentences, the compact-day scenario cut ("A day turns compact once its last entry is gone @phone": restore from 1cb7bf6 if not wanted), the axe exclusion on `.rail-list`, navigation onNavigate wiring now unit-proved, S10 candidates, `carriedName` and `placeholderRoom` unused in e2e/helpers.ts, release 0.4.1.
