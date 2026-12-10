# Coverage report: replaced e2e files

Merged from the `## Coverage` sections of `ledger/U4.md` to `U8.md` (S12) and the scenario tables of `ledger/U2.md` and
the other ledgers. Client coverage only; server-side code is judged by the scenario mapping.

Method. Baseline: `npm run coverage:e2e -- <file>` on the unchanged e2e file. Replacement: `npm run coverage` (the `unit`
and `component` projects) plus the e2e files the unit kept, compared with `scripts/coverage-diff.mjs`. An e2e run also
loads the layout, the shell and every route it passes, which a component test does not render, so "not covered by the
replacement alone" is large and no measure of loss. The figure that counts is the baseline lines that neither the
replacement nor the retained e2e files cover. Each unit measured on its own branch, against the e2e files of the other
units in their old state, so none of the figures is a run over the merged tree.

## U2: deleted files, server tier by scenario mapping

| deleted e2e file | where its behaviour went |
|---|---|
| `smoke` | "Scenario: App is hydrated before tests interact" is `e2e/harness.test.ts` |
| `test-routes` | `src/routes/__test/test-routes.test.ts`: "Test routes answer 404 without the test flag", "Reset leaves an empty archive with the starter tags", "Seed returns the ids of what it inserted", "Seeded spots carry their photos" |
| `redesign-shots` | removed with its three `design-system` scenarios (screenshot and fixture checks of a finished design phase); the mockup pages stay, guarded by `src/routes/__mockups/redesign/redesign-guard.test.ts` |

## U4: archive and recipe page

| replaced e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `archive-states` (tag collapse to `FilterBar`, geometry cut) | 1028 | 0 | no lost line |
| `archive` (rows to `RecipeCard`, clamp and phone line cut) | 653 | 0 | no lost line |
| `featured` (stack to `FeaturedStack`, photo carry to a component test) | 1005 | 2: `FeaturedStack.svelte` 39 and 44 | accepted: header and closing brace of `key()`, its body is covered by "Scenario: Arrows and keyboard step through the stack" |
| `cook-view` (scaled fractions to the recipe page component test, geometry cut) | 888 | 17 in `parse.ts`, `scale.ts` and `+page.svelte` | accepted: function headers, closing braces and an uninitialised `let`; the bodies are covered by `parse.test.ts`, `scale.test.ts` and the component test |
| `archive-motion` (deleted: motion) | 687 | 0 | no lost line |
| `recipe-motion` (deleted: motion) | 931 | 0 | no lost line against the kept suite; against `archive-filters` and the unit and component runs alone, 34 lines (the view-transition callback in `motion.ts`, `Shell.svelte` 86, recipe page frame and menu code) are reached only by e2e runs that open the recipe page, which `archive-states`, `recipe-page` and `wake-lock` still do |

## U5: recipe form and import

| replaced e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `recipe-form` (defaults, parse preview, lines and sections, Enter, plate, suggestions and tag chips moved; two motion tests cut) | 61 source files | 15: `SectionsEditor.svelte` 62, 64, 66, 72, 74, 76, 79, 83; `TagInput.svelte` 33, 36; `motion.ts` 110, 117; `wake-lock.ts` 27 to 29 | accepted: function headers and braces (the vitest report has no line for them); `wake-lock.ts` is covered by `recipe-page` and `wake-lock` |
| `form-states` (one test cut, one trimmed) | 44 source files | 205 lines, all on the recipe page | accepted: the cut geometry test saved a 50-line recipe and landed on the page; `recipe-page`, `wake-lock` and `journey` cover it |
| `import`, `recipe-image` (motion-only tests cut) | not measured | n/a | the cut tests only read animation state; their flows are in kept tests |

Scenario mapping of the moves: "New recipe defaults to 2 servings" is the unit test `defaults.test.ts`; "A new recipe form
starts with one line, the plate and four suggestions" is `new-form.component.test.ts`; "An edited recipe without a title
keeps a neutral plate" and "Parse preview updates while typing" are `RecipeForm.component.test.ts`; the draft scenarios
are `RecipeForm.draft.component.test.ts`.

## U6: plan and shopping list

| replaced e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `list-states` (deleted) | 756 | 0 | the three states are `list-states.component.test.ts`, the long-name behaviour is `Item.component.test.ts`; 333 lines are lost against the replacement tests alone, all shell code every kept e2e file reaches |
| `plan` | 757 | 0 | week, today and add affordances are `plan-states.component.test.ts` |
| `plan-states` | 1319 | 1: `clear.ts` 32 | accepted: places a menu above its trigger, reached by accident through the page height; the placement is geometry |
| `plan-entries` | 1041 | 21: `motion.ts` 76, 83 to 93, 110 to 117; `clear.ts` 32 | accepted: lines of the glide and fade helpers that only the cut scroll-clamp test ran |
| `plan-phone` (cuts only) | 1009 | 8: `motion.ts` 83, 84, 93, 110 to 112, 117; `clear.ts` 32 | accepted: the cut compact-day and menu-clear tests were the only runs of those lines |
| `list-check` (cuts only) | 855 | 12: `list/+page.svelte` 105 to 115, `motion.ts` 76 | accepted: the row exit transition and the FLIP call only the cut tests ran; that a row leaves is proven by "Clear checked is disabled with nothing checked" |

## U7: Eating Out

| replaced e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `spots-card` (deleted, two tests moved, two cut) | 322 not reached by the new tests alone (shell, list page and layout) | 0 | card parts are `SpotCard.component.test.ts`; clamp and grid fit are geometry |
| `spots-form` (five tests moved) | 271 not reached by the new tests alone | 2: `TagInput.svelte` 39 and 44 | accepted: opening and closing line of `onInput`, its body (the comma split) is covered by the `SpotForm` component test |
| `spots-hero`, `spots-shell` (deleted) | not measured | not measured | motion and fingerprint render checks; the kept spot files carry the behaviour |
| `spots-rank` | not replaced | n/a | kept: ranks are the unit test `query.test.ts`, the three page tests prove the wiring |

## U8: shell, navigation, design system and home

| replaced e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `home-states` (three states and Top spots to `page.component.test.ts`, long titles cut, dashboard trimmed) | 1310 | 0 | 433 lines are lost against the unit and component runs alone, all shell, layout and routes the kept e2e files cover |
| `icons` (moved to `scripts/icons.test.ts`) | 483 | 0 | the e2e run only loaded Home; the icon checks read `static/` and `app.html` |
| `fingerprint` (three tests to `layout-smoke`) | not measured | not measured | the accent and font tests moved unchanged; "App pages load nothing from other origins" waits on `document.fonts.ready` and then watches a short window (`stays`) instead of `networkidle`, so a request that comes late is still seen (the Spot page twin in `spots-page` does the same) |
| `phone-bar`, `transitions` (to `nav`, one cut set) | not measured | not measured | the moved tests moved unchanged; the cut ones are CSS, geometry and motion; "Navigation inside one area skips the page transition" and the `onNavigate` call of `viewTransition` are now `src/routes/(app)/layout.component.test.ts`, the wait on `navigation.complete` is in `motion.test.ts` |
| `chrome-cursor` (deleted, all three) | not measured | not measured | CSS `cursor` and `user-select`, no logic (S10); the rules rest on the vendored fingerprint (`check-drift`, `check-slop`) |
| `overlay-motion` (deleted, all three) | not measured | not measured | animation durations and reduced-motion sampling (motion, S10); the primitives' instant branch stays in `motion.test.ts` |
| `nav-fit` (deleted) | not measured | not measured | box positions of the top bar at three widths (geometry, S10); sideways scroll stays in `layout-smoke` and the nightly width matrix |
| `home` › Home carries each recipe hero name once | not measured | not measured | moved to `page.component.test.ts`; the archive twin (stack and list) is `recipes/page.component.test.ts` |

## Scenarios left with weaker proof, for Gate 2

The navigation scenario "Reduced motion skips the page transition" has a unit proof only (`src/lib/motion.test.ts` ›
"viewTransition starts a transition only when supported and motion is allowed"). "Area change uses a view transition"
adds the layout component test for the `onNavigate` call and a unit test for the wait on `navigation.complete`.

U4 to U8 left requirement texts that keep geometry sentences and no scenario for them (accepted, and now stated as a
`**Reason**` line in each requirement of the delta specs): the "readable without
horizontal page scroll down to 320 px" lines (archive states, cook view, tag manager states), the cook view "side by
side from 768 px", the opaque scrolled navigation card, the top bar fitting from 1024 px, 44 px phone targets, "nothing
under the navigation", the two and three Top spots columns, the spot card clamp and grid fit, and the plan's compact
days, tablet stacking and five-entry slot. They rest on the overflow smoke (`layout-smoke`), the nightly width matrix
and Rue's visual judgement.

## S10 cuts: CSS, geometry and motion

| unit | what was cut | what covers it now |
|---|---|---|
| U4 | archive filter glide, shared hero image names, line clamp, long-title layout, cook view wrapping and side-by-side layout | `archive-filters` for filtering; the name contract is in `RecipeCard` and the recipe page component tests; tag reach is the collapse test in `FilterBar` |
| U5 | line, section, discard dialog, image swap, import progress and preview animations; sticky-bar and three-width import renders | the kept form, image and import tests, which hold the flows the animations decorated |
| U6 | slide-in and page-end glide, compact days, tablet stacking, five-entry matrix, menus clear of the bar, thumb sizes, wrapping | `Item` component test (the full name and amount are shown), "Phone plan works without drag", "Days are stacked on the phone" |
| U7 | spot photo transitions, fingerprint render and overflow checks, clamp, grid fit, placeholder fit at four widths | the kept `spots-*` files and `layout-smoke` |
| U8 | target sizes, focus ring walk, reduced-motion sampling, chrome cursor, top bar and phone bar fit, nav boxes, overlay motion, bottom sheet at 844, column counts, view-transition names | `layout-smoke`, `nav`, `dialogs` (one test per dialog) and the nightly width matrix |

Screenshot scenarios stay manual.

## Run time, before and after

Before: U2's task 2.1 run of the unchanged suite, `workers: 1`, both projects, under load, one test red (the thumb-size
test of `list-states`). After: `CI=1 npx playwright test --workers=3 --grep-invert @nightly` on the final tree, one run.

| | before | after |
|---|---|---|
| e2e runs, phone | 401 (88 skipped) | 43 |
| e2e runs, desktop | 407 (31 skipped) | 222 |
| e2e runs, total | 808 (119 skipped) | 265 (263 without `@nightly`) |
| e2e files | 64 | 50 |
| `@nightly` runs | none | 2 |
| `redesign-shots` | 707 s | gone |
| local wall time | 1771 s (29.5 min), 688 passed | 209 s (3.5 min), 263 passed |
| local wall time, U2's three-worker run, `--grep-invert @nightly`, 344 tests | not applicable | 4.9 min (297 s) |
| CI e2e step, `homelab-check` median | about 2250 s | not measured until the post-merge check |

The proxy ratio target of design.md (D6) is 400 / 2250, about 0.18. The after counts come from `npx playwright test
--list`. The local wall times come from machines at a load of 12 to 30, so they are upper bounds, and the CI number is
the e2e step median over 5 PRs in `proposal.md`, measured after the merge.
