# Graph Report - ci-test-overhaul--U9  (2026-12-10)

## Corpus Check
- 556 files · ~391,561 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .css 7, .woff2 6, (none) 2)

## Summary
- 4494 nodes · 8670 edges · 244 communities (229 shown, 15 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 606 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c12e3b5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Tasks: build-cooking-hub (units 1–20)
- Requirement: Featured stack
- schema.org Recipe JSON-LD
- with
- package.json
- copy.ts
- ADDED Requirements
- vitest
- Requirement: Main navigation
- 3. Entities
- import.ts
- (app)/+page.svelte
- Product
- button/Button.svelte
- (app)/list/+page.svelte
- recipes/save.ts
- FeaturedStack.svelte
- recipes/RecipeForm.svelte
- (app)/plan/+page.svelte
- fold
- cue.ts
- RecipePicker.svelte
- getDb
- nav.ts
- journey.test.ts
- helpers.ts
- seed/+server.ts
- Proposal: build-cooking-hub
- motion.ts
- reset
- Archive.svelte
- recipes/AddToPlan.svelte
- lib/plan/Entry.svelte
- ref_app
- plan.ts
- wire/list/ListScreen.svelte
- ImageField.svelte
- design-system Specification
- plan/CopyWeek.svelte
- steps
- MenuButton.svelte
- RecipeView.svelte
- 0002_core.sql
- hifi/list/ListScreen.svelte
- Requirement: Featured stack
- svelte
- component.ts
- eating-out/[id]/+page.svelte
- Requirement: Today dashboard
- hifi/overlays/+page.svelte
- server/spots.ts
- plan/MoveTo.svelte
- RecipeCard.svelte
- lib/shell/PhoneBar.svelte
- Requirement: Plan on the phone
- seed
- open
- Requirement: CI workflow
- Cards.svelte
- Layer 2: spec coverage (249 scenarios: 96 unit, 125 e2e, 28 manual; no gaps)
- e2e/fixtures.ts
- 2026-10-20-build-cooking-hub/flow.yaml
- rules
- SpotForm.svelte
- recipes/tags/+page.svelte
- Requirement: Add spot form
- wire/overlays/+page.svelte
- tsconfig.json
- Design: build-cooking-hub
- Requirement: Area navigation
- recipes/[id]/+page.svelte
- hifi/plan/Week.svelte
- 2026-11-17-redesign/tasks.md
- spots-edit.test.ts
- types.ts
- Lentil Soup Mockup Photo
- Penne Arrabbiata Mockup Photo
- Pumpkin Soup Mockup Photo
- Ricotta Pancakes Mockup Photo
- Sourdough Mockup Photo
- Spaghetti Pomodoro Mockup Photo
- Village Salad Mockup Photo
- Yoghurt Bowl Mockup Photo
- app.d.ts
- #lib
- (app)/recipes/+page.svelte
- wire/home/Dashboard.svelte
- hifi/form/RecipeForm.svelte
- Frame.svelte
- markdown.ts
- formatScore
- wire/form/RecipeForm.svelte
- archive-filters.test.ts
- spots
- dnd.ts
- Decisions
- draft.ts
- redesign/fixtures.ts
- release Specification
- overlays/AddToPlan.svelte
- Requirement: Spot page
- Requirement: Plan entries
- SectionsEditor.svelte
- Scope: add-food-spots
- Requirement: Spot search and filters
- Requirement: Spot search and filters
- Rues Cooking Hub: functional contract
- 4. Routes
- Requirement: Mockups before feature UI
- Scope: redesign
- package.mjs
- 2026-11-03-add-food-spots/proposal.md
- ADDED Requirements
- Requirement: Top spots
- 5. Cross-cutting behavior
- reducedMotion
- updates
- 2026-11-03-add-food-spots/flow.yaml
- Codebase (explorer reports)
- Requirement: Eating Out list
- Review
- Banned patterns
- Requirement: Eating Out list
- ref_types
- Design fingerprint: reference
- Requirement: Local draft of an unsaved recipe
- layout-smoke.test.ts
- SpotFilters.svelte
- Requirement: Edit spot
- Requirement: Mark visited
- Requirement: Eating Out list
- Requirement: Spot sort
- Requirement: Version 0.2.0
- Requirement: Edit spot
- Requirement: Mark visited
- Requirement: Spot sort
- Requirement: Screen stays awake on the recipe page
- with
- hifi/home/Dashboard.svelte
- Requirement: List states and one-handed use
- RecipeCard
- 2026-11-03-add-food-spots/verification.md
- scripts
- icon/+page.svelte
- AddSlot.svelte
- Design System: Design fingerprint
- check-slop.mjs
- Scope: build-cooking-hub
- Requirement: Recipe form states
- Explore notes: redesign (gate 3), running log
- shell/Button.svelte
- 2026-11-17-redesign/proposal.md
- Requirement: Tag manager states
- RecipeFormDraft
- 2026-11-17-redesign/flow.yaml
- Coverage report: replaced e2e files
- Requirement: Area navigation
- Requirement: Add spot form
- overlays/MoveTo.svelte
- Requirement: Add spot form
- Requirement: Cook view on the phone
- MODIFIED Requirements
- toast.svelte.ts
- Requirement: Servings scaling on the recipe page
- ci.yml
- Requirement: Servings scaling on the recipe page
- ui/Icon.svelte
- FilterBar.svelte
- Requirement: Proof commands
- Requirement: Spot page
- sheet/Sheet.svelte
- Requirement: Local draft of an unsaved recipe
- Redesign references — Cooking Hub
- hifi/plan/PlanScreen.svelte
- Requirement: Version 0.4.0
- 2026-11-13-gate-1-decisions/flow.yaml
- 2026-11-13-gate-1-decisions/proposal.md
- Requirement: Import states on every width
- wire/list/states/+page.svelte
- Requirement: E2E projects and isolation
- e2e-tags.test.ts
- recipes/wake-lock.test.ts
- overlays/AddFromPlan.svelte
- wire/plan/data.ts
- Requirement: Test-only routes
- Requirement: Sort
- MODIFIED Requirements
- e2e/wake-lock.test.ts
- 2026-11-13-gate-1-decisions/verification.md
- Requirement: Test-only routes
- Requirement: Today dashboard states
- devDependencies
- Item.svelte
- ci-test-overhaul/tasks.md
- ADDED Requirements
- SpotForm.component.test.ts
- wire/plan/states/+page.svelte
- Requirement: Spot photo transition
- Scope: ci-test-overhaul (rollout)
- 2026-11-13-gate-1-decisions/tasks.md
- Requirement: Spot ranks
- overlays/Button.svelte
- ci-test-overhaul/proposal.md
- (app)/+layout.svelte
- wire/plan/Picker.svelte
- menu/Menu.svelte
- 4.5 `/recipes/[id]` Recipe page
- ci-test-overhaul/design.md
- Mockup photo credits for /__mockups (Openverse, CC0)
- list.test.ts
- Requirements
- FeaturedStack.component.test.ts
- runner
- list-plan.test.ts
- Requirement: Spot storage
- ci-test-overhaul/flow.yaml
- Requirement: List states and one-handed use
- new/form/+page.svelte
- stage.svelte.ts
- wire/plan/PlanScreen.svelte
- Requirement: Component tests
- Requirement: Test tags and tiers
- Requirement: Tests at the lowest tier
- viewTransition
- Requirement: Tag manager states
- workflows.test.ts
- [id]/page.component.test.ts
- Requirement: Spot ranks
- Ledger U5: recipe form and import
- Ledger U6: plan and shopping list
- Requirement: E2E failure diagnosis
- coverage-diff.mjs
- MODIFIED Requirements
- MODIFIED Requirements
- self-hosted-runner
- markdown-it (Markdown, raw HTML disabled)
- Ledger U2: e2e contract
- @axe-core/playwright
- markdown-it
- typescript@^6.0.3
- @vitest/browser-playwright
- vitest-browser-svelte
- @vitest/coverage-v8@^5.0.5

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 99 edges
2. `svelte` - 70 edges
3. `vitest` - 68 edges
4. `test` - 57 edges
5. `reset()` - 54 edges
6. `open()` - 51 edges
7. `seed()` - 48 edges
8. `MockData` - 43 edges
9. `@playwright/test` - 42 edges
10. `reducedMotion()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Scenario: Tests without a reset are safe side by side` --references--> `reset()`  [INFERRED]
  openspec/changes/ci-test-overhaul/specs/harness/spec.md → e2e/helpers.ts
- `Scenario: A phone-dependent test without a tag fails the guard` --references--> `posture()`  [INFERRED]
  openspec/changes/ci-test-overhaul/specs/harness/spec.md → e2e/helpers.ts
- `Menu` --references--> `name()`  [INFERRED]
  DESIGN-reference.md → e2e/spots-form-errors.test.ts
- `Modified Capabilities` --references--> `home()`  [INFERRED]
  openspec/changes/ci-test-overhaul/proposal.md → src/routes/(app)/page.component.test.ts
- `Scenarios left with weaker proof, for Gate 2` --references--> `viewTransition()`  [INFERRED]
  openspec/changes/ci-test-overhaul/coverage.md → src/lib/motion.ts

## Import Cycles
- 2-file cycle: `src/lib/server/recipes.ts -> src/lib/server/tags.ts -> src/lib/server/recipes.ts`

## Hyperedges (group relationships)
- **build-cooking-hub planning artifacts** — openspec_changes_archive_2026_10_20_build_cooking_hub_decisions, openspec_changes_archive_2026_10_20_build_cooking_hub_scope, openspec_changes_archive_2026_10_20_build_cooking_hub_proposal, openspec_changes_archive_2026_10_20_build_cooking_hub_design, openspec_changes_archive_2026_10_20_build_cooking_hub_tasks, openspec_changes_archive_2026_10_20_build_cooking_hub_verification [EXTRACTED 1.00]
- **Recipe → plan → shopping list pipeline** — openspec_specs_recipe_import_spec_read_a_recipe_from_a_page, openspec_specs_recipes_spec_recipe_fields_and_validation, openspec_specs_ingredients_spec_ingredient_line_parser, openspec_specs_meal_plan_spec_plan_entries, openspec_specs_shopping_list_spec_add_from_plan, openspec_specs_shopping_list_spec_recipe_to_list_journey [EXTRACTED 1.00]
- **v0.1.0 ship runbook outward steps** — docs_release_public_repo_bootstrap, docs_release_check_runner_registration, docs_release_bump_secrets, docs_release_main_ruleset, docs_release_release_workflow, docs_release_homelab_service [EXTRACTED 1.00]
- **E2E recipe-import fixture pages (Fixture Kitchen)** — e2e_fixtures_import_broken_image_tomato_soup, e2e_fixtures_import_dessert_tags_plum_crumble, e2e_fixtures_import_lemon_tart_lemon_tart, e2e_fixtures_import_meta_only_grandmas_pie [INFERRED 0.85]
- **E2E test isolation harness** — openspec_specs_harness_spec_test_only_routes, openspec_specs_harness_spec_e2e_projects_and_isolation, openspec_specs_harness_spec_proof_commands [INFERRED 0.85]
- **Gate 1 planner additions in the design** — openspec_changes_archive_2026_10_20_build_cooking_hub_decisions_gate_1_planner_additions, openspec_changes_archive_2026_10_20_build_cooking_hub_design_shopping_amounts_parts, openspec_changes_archive_2026_10_20_build_cooking_hub_design_name_keys, openspec_changes_archive_2026_10_20_build_cooking_hub_design_import_regex_json_ld [INFERRED 0.85]
- **Homelab deploy constraints shaping the app** — openspec_changes_archive_2026_10_20_build_cooking_hub_research_infra_plain_http_secure_context, openspec_changes_archive_2026_10_20_build_cooking_hub_research_infra_systemd_readwritepaths, openspec_changes_archive_2026_10_20_build_cooking_hub_split_homelab_upload_body_limits, openspec_changes_archive_2026_10_20_build_cooking_hub_decisions_images_as_sqlite_blob, openspec_changes_archive_2026_10_20_build_cooking_hub_decisions_plain_http_no_secure_context [INFERRED 0.85]
- **Captured real-site recipe pages for import parser (RecipeTin Eats, Allrecipes, BBC Good Food, Simply Recipes, Eat this!)** — fixtures_import_butter_chicken_recipe, fixtures_import_chocolate_chip_cookies_recipe, fixtures_import_easy_pancakes_recipe, fixtures_import_guacamole_recipe, fixtures_import_no_recipe_eat_this [INFERRED 0.85]
- **Reduced-motion contract across capabilities** — openspec_specs_design_system_spec_motion_module, openspec_specs_navigation_spec_page_transitions, openspec_specs_navigation_spec_area_navigation, openspec_specs_recipe_detail_spec_hero_motion, openspec_specs_archive_spec_archive_grid, openspec_specs_shopping_list_spec_check_off [INFERRED 0.95]

## Communities (244 total, 15 thin omitted)

### Community 0 - "Tasks: build-cooking-hub (units 1–20)"
Cohesion: 0.41
Nodes (21): Tasks: build-cooking-hub (units 1–20), U1 Establish the harness and app foundation, U10 App shell: navigation and page transitions, U11 Recipe form, images and editing, U12 Archive grid, filters, search, sort and favourites, U13 Plan week view, entries and copy week, U14 Import flow, U15 Recipe page (+13 more)

### Community 1 - "Requirement: Featured stack"
Cohesion: 0.05
Nodes (41): MODIFIED Requirements, Requirement: Archive list, Requirement: Archive states, Requirement: Featured stack, Requirement: Filters, Requirement: Recipe list pages by 24, Requirement: Sort, Requirement: Tag filter shows eight tags first (+33 more)

### Community 2 - "schema.org Recipe JSON-LD"
Cohesion: 0.06
Nodes (39): E2E_APP_DIR (e2e against unpacked tarball in CI), E2E reset helper and /__test/* routes (COOKING_HUB_TEST=1), npm run package (release tarball + sha256), OpenSpec capability specs (archive, recipe-import, meal-plan, shopping-list, ...), Playwright projects phone (390x844 touch) and desktop (1280x800), npm run proof (svelte-check, build, vitest), npm run proof:full (proof + Playwright e2e), Rues Cooking Hub (project) (+31 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (46): name, needs, permissions, secrets, uses, with, name, outputs (+38 more)

### Community 4 - "package.json"
Cohesion: 0.15
Nodes (12): dependencies, sharp@^0.35.5, @sveltejs/adapter-node@^6.0.0, engines, node, imports, #lib, name (+4 more)

### Community 5 - "copy.ts"
Cohesion: 0.14
Nodes (12): Types contract (src/lib/types.ts), Recipe fields and validation (recipes), COPY, tagsShowAll(), contract, copyList, busy, from (+4 more)

### Community 6 - "ADDED Requirements"
Cohesion: 0.04
Nodes (45): ADDED Requirements, MODIFIED Requirements, REMOVED Requirements, Requirement: Accessibility floor, Requirement: App icon, Requirement: Chrome cursor, Requirement: Contract states and English copy, Requirement: Light warm tokens (+37 more)

### Community 7 - "vitest"
Cohesion: 0.05
Nodes (38): Data layer, vitest, contract, copySection, product, walk(), loadConfig(), runWithCiRetries() (+30 more)

### Community 8 - "Requirement: Main navigation"
Cohesion: 0.05
Nodes (42): ADDED Requirements, MODIFIED Requirements, REMOVED Requirements, Requirement: Area-aware header actions, Requirement: Area navigation, Requirement: Context add button, Requirement: Desktop header fits at 1024 px, Requirement: Desktop top bar (+34 more)

### Community 9 - "3. Entities"
Cohesion: 0.18
Nodes (11): 3. Entities, Category memory, Dashboard (derived, not stored), Image, Ingredient section and ingredient line, Plan entry, Recipe, Recipe draft (browser-local, not stored on the server) (+3 more)

### Community 10 - "import.ts"
Cohesion: 0.10
Nodes (37): R2 sites block fetches / lack JSON-LD, recipe-import delta spec (ADDED Requirements), recipe-import Specification, Import fallback (recipe-import), Import flow (recipe-import), Read a recipe from a page (recipe-import), asArray(), clean() (+29 more)

### Community 11 - "(app)/+page.svelte"
Cohesion: 0.06
Nodes (28): Requirement: Spot cards, Scenario: Location text joins what exists, Scenario: Long spot names are clamped, Scenario: Sparse card shows no empty parts, Scenario: Spot grid fits narrow phones, Scenario: Visited card shows photo, name, tags, location, price and score, Requirement: Spot cards, Scenario: Location text joins what exists (+20 more)

### Community 12 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 13 - "button/Button.svelte"
Cohesion: 0.06
Nodes (27): dark, inert, Props, {
		variant = 'secondary',
		size = 'm',
		icon = false,
		arrow = false,
		href,
		type = 'button',
		disabled = false,
		loading = false,
		loadingLabel = 'Working',
		label,
		children,
		onclick,
		...rest
	}, describedby, {
		label,
		value = $bindable(''),
		hint,
		error,
		variant = 'pill',
		type = 'text',
		prefix,
		suffix,
		hideLabel = false,
		id = uid,
		...rest
	}, Props, uid (+19 more)

### Community 14 - "(app)/list/+page.svelte"
Cohesion: 0.07
Nodes (29): stagger(), arrive(), closeEdit(), { data }, done, editError, editing, flipped (+21 more)

### Community 15 - "recipes/save.ts"
Cohesion: 0.13
Nodes (24): sharp (image downscaling dependency), Recipe images (recipes), ImageError, minutes(), Resolved, resolveImage(), saveFromForm(), SaveResult (+16 more)

### Community 16 - "FeaturedStack.svelte"
Cohesion: 0.14
Nodes (15): Shared hero view transition recipe-hero-<id>, Hero motion (recipe-detail), heroName(), at, current, digits, key(), line (+7 more)

### Community 17 - "recipes/RecipeForm.svelte"
Cohesion: 0.07
Nodes (27): cookMinutes, description, dismissed, {
		draft,
		tags,
		errors = {},
		action = '',
		heading = 'Recipe',
		notice = null,
		cancelHref = '/recipes',
		keep = false,
		imported = false,
		host = '',
		restore = false,
		untitled = '',
		ondiscarddraft
	}, formDraft(), guard, imagePicked, imageRemoved (+19 more)

### Community 18 - "(app)/plan/+page.svelte"
Cohesion: 0.09
Nodes (26): land(), placed(), placeKey(), submitCheck(), board, copying, { data }, direction (+18 more)

### Community 19 - "fold"
Cohesion: 0.18
Nodes (12): U7: Eating Out, Coverage, Ledger U7: Eating Out, Scenarios, add(), isNew(), known, onInput() (+4 more)

### Community 20 - "cue.ts"
Cohesion: 0.13
Nodes (18): Buttons, Cards, rows, toasts, Components, Fields, Menu, Phone dock, scrolled bar, detail actions, Primitives, Signature parts (+10 more)

### Community 21 - "RecipePicker.svelte"
Cohesion: 0.07
Nodes (29): getBoard(), recipes, current, dayName, error, focus(), keep, mode (+21 more)

### Community 22 - "getDb"
Cohesion: 0.08
Nodes (55): Favourites (archive), add(), clock, tagId(), titles(), getDb(), recipe(), deleteEntry() (+47 more)

### Community 23 - "nav.ts"
Cohesion: 0.10
Nodes (21): 2. Nav area, divider and area-aware header actions, Contracts, activeArea(), areas, HeaderAction, HeaderActions, headerActions(), plusHidden() (+13 more)

### Community 24 - "journey.test.ts"
Cohesion: 0.13
Nodes (11): dirs, FixtureServer, jpeg(), page(), startFixtureServer(), field(), importIt(), field() (+3 more)

### Community 25 - "helpers.ts"
Cohesion: 0.10
Nodes (25): allEntries(), carriedName(), entries(), expectNoEntries(), mainNav(), makeLong(), openNav(), phoneBar() (+17 more)

### Community 26 - "seed/+server.ts"
Cohesion: 0.12
Nodes (20): Test-only routes (harness), @sveltejs/kit, setTestToday(), resetDb(), requireTestFlag(), testFlag(), IsoDate, Price (+12 more)

### Community 27 - "Proposal: build-cooking-hub"
Cohesion: 0.12
Nodes (29): Proposal: build-cooking-hub, Done criteria (mockups approved, proof:full green, v0.1.0 released), Home S32, Meal plan S23–S27, Recipe archive S9–S22, home delta spec (ADDED Requirements), ingredients delta spec (ADDED Requirements), meal-plan delta spec (ADDED Requirements) (+21 more)

### Community 28 - "motion.ts"
Cohesion: 0.13
Nodes (19): Coverage, arriveInPlace(), bezier(), easeOut, flipOnPage(), flipOptions(), pop(), slideOut() (+11 more)

### Community 29 - "reset"
Cohesion: 0.08
Nodes (9): full, reset(), main(), tile(), names, full, rename(), row() (+1 more)

### Community 30 - "Archive.svelte"
Cohesion: 0.07
Nodes (28): active, { all, tags, start = {}, worst = false, featured = $bindable(0) }, expanded, fav, flipped, fold(), isFav(), limit (+20 more)

### Community 31 - "recipes/AddToPlan.svelte"
Cohesion: 0.11
Nodes (16): added, count, date, days, direction, error, fmt(), formId (+8 more)

### Community 32 - "lib/plan/Entry.svelte"
Cohesion: 0.13
Nodes (12): board, close(), dragging, { entry }, error, keep, mode, onkeydown() (+4 more)

### Community 33 - "ref_app"
Cohesion: 0.05
Nodes (43): missing, MockData, data, data, r, { label, note, children }, data, data (+35 more)

### Community 34 - "plan.ts"
Cohesion: 0.09
Nodes (46): Server function stubs and owners (U5–U19), Plan entries (meal-plan), addDays(), fromUtc(), isIsoDate(), toUtc(), weekDays(), weekStart() (+38 more)

### Community 35 - "wire/list/ListScreen.svelte"
Cohesion: 0.12
Nodes (14): mockData(), listFor(), planFor(), AISLES, alias, Group, itemsText(), listFor() (+6 more)

### Community 36 - "ImageField.svelte"
Cohesion: 0.12
Nodes (17): forget(), hasImage, {
		imageId = null,
		url = $bindable(''),
		removed = $bindable(false),
		picked = $bindable(''),
		error = '',
		title = '',
		untitled = '',
		onchange
	}, initial, linkPreview, localError, message, named (+9 more)

### Community 37 - "design-system Specification"
Cohesion: 0.13
Nodes (20): Palette: cream/sand ground, olive + brick accents, one dark tile, glass, Foundation S1–S8, R7 animation jank on phone, design-system delta spec (ADDED Requirements), navigation delta spec (ADDED Requirements), Verification: build-cooking-hub, Follow-up: hard-coded animation durations outside tokens, Follow-up: 310+ digit minutes/servings → Infinity → uncaught ValidationError (500) (+12 more)

### Community 38 - "plan/CopyWeek.svelte"
Cohesion: 0.11
Nodes (10): Shared Sheet dialog (bottom sheet on phone), at, confirming, direction, message, {
		open,
		monday,
		today,
		existing,
		sources,
		onclose
	}, source, submitting (+2 more)

### Community 39 - "steps"
Cohesion: 0.11
Nodes (18): env, name, runs-on, steps, PORT, jobs, build-and-test, if (+10 more)

### Community 40 - "MenuButton.svelte"
Cohesion: 0.12
Nodes (9): expanded, { label, name, items, radio = false, align = 'end', sheet, onpick, children }, Props, sheetOpen, uid, closing, { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, Props (+1 more)

### Community 41 - "RecipeView.svelte"
Cohesion: 0.05
Nodes (54): MockLine, MockTag, LEAD, LONG_LINE, NUMBER, odd, scaleLine(), show() (+46 more)

### Community 42 - "0002_core.sql"
Cohesion: 0.14
Nodes (21): tags, category_memory, images, ingredient_lines, plan_entries, plan_entries_day, recipe_tags, recipes (+13 more)

### Community 43 - "hifi/list/ListScreen.svelte"
Cohesion: 0.05
Nodes (31): AISLES, alias, itemsText(), ListItem, ListView, afp, checked, draft (+23 more)

### Community 44 - "Requirement: Featured stack"
Cohesion: 0.06
Nodes (32): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: Archive list, Requirement: Archive states, Requirement: Featured stack, Requirement: Recipe list pages by 24, Requirement: Tag filter shows eight tags first (+24 more)

### Community 45 - "svelte"
Cohesion: 0.04
Nodes (39): Route layout: (app) group holds the nav; /__mockups and /__test outside, svelte, Props, { title, body, heading = 'h2', action }, ariaCurrent, Props, selectable, { title, meta, value, href, onclick, current = false, selected, leading, action } (+31 more)

### Community 46 - "component.ts"
Cohesion: 0.06
Nodes (15): blank, blank, props, FormDraft, appPage, forms, { freshPage }, navigation (+7 more)

### Community 47 - "eating-out/[id]/+page.svelte"
Cohesion: 0.09
Nodes (20): actionsEl, before, closeMenu(), { data }, deleting, host, initial, items (+12 more)

### Community 48 - "Requirement: Today dashboard"
Cohesion: 0.07
Nodes (28): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: Today dashboard, Requirement: Today dashboard states, Requirement: Top spots, Scenario: Dashboard falls back to the first recipe entry of today, Scenario: Dashboard matches the signed-off hi-fi (+20 more)

### Community 49 - "hifi/overlays/+page.svelte"
Cohesion: 0.08
Nodes (25): { live = false, open = $bindable(false), title, kicker, body, verb, cancel = 'Cancel', onconfirm }, Props, Props, { title, kicker, label, alert = false, children, actions }, uid, IconName, { name, size = 18 }, paths (+17 more)

### Community 50 - "server/spots.ts"
Cohesion: 0.13
Nodes (31): Schema — `migrations/0003_food_spots.sql` ⚠ irreversible on Rue's database once deployed, 1. Spot data layer, migration and test routes (contract), blankToNull(), byName(), cards(), compareName(), compareScore(), createSpot() (+23 more)

### Community 51 - "plan/MoveTo.svelte"
Cohesion: 0.17
Nodes (9): Place, current, date, {
		entry,
		days,
		today,
		onmove,
		onclose
	}, slot, start, title, unchanged (+1 more)

### Community 52 - "RecipeCard.svelte"
Cohesion: 0.21
Nodes (12): Archive state in the URL (?tags, fav, q, sort), archive delta spec (ADDED Requirements), archive Specification, Archive grid (archive), Featured stack (archive), Filters (archive), Search (archive), Sort (archive) (+4 more)

### Community 53 - "lib/shell/PhoneBar.svelte"
Cohesion: 0.19
Nodes (14): struck(), 14. Shell navigation: top bar, phone bar, context "+", recipe actions, guard, 18. Plan: desktop week, phone days, context "+", 19. Shopping list and context "+", addHref(), contextAdd(), registerContextAdd(), takeAddFlag() (+6 more)

### Community 54 - "Requirement: Plan on the phone"
Cohesion: 0.07
Nodes (28): ADDED Requirements, MODIFIED Requirements, Requirement: Context add on Plan, Requirement: Desktop week states, Requirement: Plan on the phone, Requirement: Week view, Scenario: A day turns compact once its last entry is gone, Scenario: Days are stacked on the phone (+20 more)

### Community 55 - "seed"
Cohesion: 0.10
Nodes (8): Dialog, dialogs, seed(), seedPancakes(), recipeCount(), rows(), tagNamesOf(), sharp

### Community 56 - "open"
Cohesion: 0.18
Nodes (7): open(), openCopy(), imageCount(), jpeg(), newForm(), recipes(), rows()

### Community 57 - "Requirement: CI workflow"
Cohesion: 0.06
Nodes (30): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: CI workflow, Requirement: Nightly e2e workflow, Requirement: Release runbook, Requirement: Required check on main, Requirement: Version 0.4.1 (+22 more)

### Community 58 - "Cards.svelte"
Cohesion: 0.06
Nodes (35): MockRecipeFull, Hide, Props, { recipe, start = {}, hide = {}, head = false, bar = true, worst = false }, scaled, Hide, noIngredients, noSteps (+27 more)

### Community 59 - "Layer 2: spec coverage (249 scenarios: 96 unit, 125 e2e, 28 manual; no gaps)"
Cohesion: 0.09
Nodes (5): counter(), front(), stack(), items, Layer 2: spec coverage (249 scenarios: 96 unit, 125 e2e, 28 manual; no gaps)

### Community 60 - "e2e/fixtures.ts"
Cohesion: 0.20
Nodes (13): basePort, dataBeforeBoot, Server, test, calm(), Contracts, assertPortFree(), removeStaleDb() (+5 more)

### Community 61 - "2026-10-20-build-cooking-hub/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 62 - "rules"
Cohesion: 0.25
Nodes (7): context, rules, design, proposal, specs, tasks, schema

### Community 63 - "SpotForm.svelte"
Cohesion: 0.07
Nodes (27): unsavedGuard(), edges(), NAVIGATION_CANCELLED, pill(), address, city, dismissed, {
		draft,
		tags,
		errors = {},
		notice = null,
		cancelHref = '/eating-out'
	} (+19 more)

### Community 64 - "recipes/tags/+page.svelte"
Cohesion: 0.12
Nodes (8): busy, confirming, { data }, editing, error, note, target, used

### Community 65 - "Requirement: Add spot form"
Cohesion: 0.07
Nodes (29): MODIFIED Requirements, REMOVED Requirements, Requirement: Add spot form, Requirement: Eating Out list, Requirement: Eating Out on the shared shell, Requirement: Spot cards, Requirement: Spot photo transition, Scenario: Default segment follows what exists (+21 more)

### Community 66 - "wire/overlays/+page.svelte"
Cohesion: 0.10
Nodes (17): { legend, options, columns, compact = false }, Option, Props, data, dateValue, dayAdd, dayLong, entryTitle (+9 more)

### Community 67 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): $app/tsconfig, compilerOptions, strict, exclude, extends, include

### Community 68 - "Design: build-cooking-hub"
Cohesion: 0.06
Nodes (24): Explore decisions (build-cooking-hub), Food Spots area (split off), Gate 1 planner additions (a, c–g accepted; German units declined), Design: build-cooking-hub, Alignment rule: one centred 1200px column, Components: GlassPanel, PillNav, ArrowButton, RoundNav, Card, Chip, Button, Kicker, Counter, Tile, ImagePlaceholder, Motion set table (S7, S8, S15, S16, S18, S21, S22, S31), RecipeForm + saveFromForm shared by manual form and import preview (+16 more)

### Community 69 - "Requirement: Area navigation"
Cohesion: 0.09
Nodes (22): ADDED Requirements, MODIFIED Requirements, Requirement: Area-aware header actions, Requirement: Area navigation, Requirement: Desktop header fits at 1024 px, Scenario: Active area is marked, Scenario: Active pill lands on Eating Out, Scenario: Compact tab bar shows icons only (+14 more)

### Community 70 - "recipes/[id]/+page.svelte"
Cohesion: 0.05
Nodes (32): actionsEl, alert, before, clamped, closeMenu(), { data }, deleting, field (+24 more)

### Community 71 - "hifi/plan/Week.svelte"
Cohesion: 0.04
Nodes (43): Slot, { label, entries, width = '12rem', target, dragging, before, menu, form }, Props, entriesText(), initial(), minutes(), PlanDay, PlanEntry (+35 more)

### Community 72 - "2026-11-17-redesign/tasks.md"
Cohesion: 0.11
Nodes (17): 10. Gate 5: master icon, 11. ⛔ Gate 5 review and sign-off (human stop), 12. ⛔ Build preconditions (human stop, orchestrator), 16. Recipes archive, 17. Recipe page: cook view and keep-awake, 1. Vendor fingerprint 1.0.0, slop baseline and the redesign mockup scaffold, 20. Import, recipe form, edit and tags, 21. Eating Out on the new shell and components (+9 more)

### Community 74 - "types.ts"
Cohesion: 0.07
Nodes (57): Context, Decisions, Add from plan (shopping-list), FRACTION_VALUE, NUMBER, number(), parseIngredient(), QuantityUnit (+49 more)

### Community 75 - "Lentil Soup Mockup Photo"
Cohesion: 0.50
Nodes (4): Dark Moody Food Styling, Lentil Soup Mockup Photo, Red Lentil Soup with Croutons, Rustic Bread Slices

### Community 76 - "Penne Arrabbiata Mockup Photo"
Cohesion: 0.50
Nodes (4): Bright Overhead Food Styling, Penne Arrabbiata Mockup Photo, Penne Arrabbiata Ingredients (Pan), Vine Tomatoes and Basil

### Community 77 - "Pumpkin Soup Mockup Photo"
Cohesion: 0.67
Nodes (3): Pumpkin Soup Mockup Photo, Pumpkin Soup with Croutons, Shallow Depth-of-Field Close-up

### Community 78 - "Ricotta Pancakes Mockup Photo"
Cohesion: 0.67
Nodes (3): Ricotta Pancakes Mockup Photo, Ricotta Pancake Stack, Overhead on Wooden Table

### Community 79 - "Sourdough Mockup Photo"
Cohesion: 0.67
Nodes (3): Sourdough Mockup Photo, Minimal Linen Styling, Rustic Sourdough Loaf

### Community 80 - "Spaghetti Pomodoro Mockup Photo"
Cohesion: 0.67
Nodes (3): Dark Wood Table Setting, Spaghetti Pomodoro Mockup Photo, Spaghetti Pomodoro Bowl

### Community 81 - "Village Salad Mockup Photo"
Cohesion: 0.67
Nodes (3): Village Salad Mockup Photo, Rustic Table with Fork and Towel, Village Salad (Spinach, Feta, Tomato)

### Community 82 - "Yoghurt Bowl Mockup Photo"
Cohesion: 0.67
Nodes (3): Breakfast Close-up Styling, Yoghurt Bowl with Fruit, Granola and Nuts, Yoghurt Bowl Mockup Photo

### Community 84 - "#lib"
Cohesion: 0.11
Nodes (27): Screen skeleton, Area, choices, href(), { worst = false }, IconName, { name, size = 18 }, paths (+19 more)

### Community 85 - "(app)/recipes/+page.svelte"
Cohesion: 0.12
Nodes (14): clear(), { data }, featuredIndex, filtered, handoff, limit, listEl, navigate() (+6 more)

### Community 86 - "wire/home/Dashboard.svelte"
Cohesion: 0.11
Nodes (24): MockDay, MockRecipe, MockSpot, Dash, PlanView, all, { d, recipes, parts = all }, full (+16 more)

### Community 87 - "hifi/form/RecipeForm.svelte"
Cohesion: 0.06
Nodes (28): describedby, {
		label,
		value = $bindable(''),
		hint,
		error,
		variant = 'pill',
		type = 'text',
		prefix,
		suffix,
		hideLabel = false,
		id = uid,
		...rest
	}, Props, uid, Parsed, parsedText(), parseLine(), UNITS (+20 more)

### Community 88 - "Frame.svelte"
Cohesion: 0.06
Nodes (40): { area, children, plus = 'shown', photo, photoName }, closeSheet(), hifi, hifiSheet, outside(), placement, plusButton, plusHref (+32 more)

### Community 89 - "markdown.ts"
Cohesion: 0.47
Nodes (3): md, renderInline(), renderMarkdown()

### Community 90 - "formatScore"
Cohesion: 0.10
Nodes (24): Requirement: Score input and display, Scenario: Invalid score keeps the other values, Scenario: Invalid scores are rejected, Scenario: Score field uses the decimal keyboard, Scenario: Score is stored without drift, Scenario: Scores display with two decimals and a dot, Scenario: Valid scores parse to hundredths, Requirement: Score input and display (+16 more)

### Community 91 - "wire/form/RecipeForm.svelte"
Cohesion: 0.08
Nodes (21): Parsed, parsedText(), parseLine(), UNITS, Errors, fileName, hasImage, ingredients (+13 more)

### Community 93 - "spots"
Cohesion: 0.17
Nodes (13): rows(), spotCount(), spots(), Codebase touchpoints, Scenario: Migration keeps existing recipe data, Requirement: Spot storage, Scenario: Deleting a spot removes its photo and tag links, Scenario: Duplicate spot names are allowed (+5 more)

### Community 94 - "dnd.ts"
Cohesion: 0.08
Nodes (22): 23. Remove the old styling, accessibility floor, graph, arrive(), easeInOut, Board, Dragged, ghost(), glide(), grab (+14 more)

### Community 95 - "Decisions"
Cohesion: 0.09
Nodes (22): name(), Components, Context, Contracts, Copy (`src/lib/copy.ts`, unit 1; corrections after the mockup stop: unit 4 only), Decisions, Desktop header fit (S17), Form save — `src/lib/spots/save.ts` (server-only imports, used from `+page.server.ts`) (+14 more)

### Community 96 - "draft.ts"
Cohesion: 0.17
Nodes (17): 1. Contracts, Review, clearDraft(), DraftStorage, isDraftWorthKeeping(), isFormShape(), isSections(), isStrings() (+9 more)

### Community 97 - "redesign/fixtures.ts"
Cohesion: 0.08
Nodes (30): AISLES, buildWeek(), DAYS, emptySets, emptySlots(), MockAisle, MockHome, MockItem (+22 more)

### Community 98 - "release Specification"
Cohesion: 0.11
Nodes (20): version, name, permissions, contents, name, on, push, tags (+12 more)

### Community 99 - "overlays/AddToPlan.svelte"
Cohesion: 0.06
Nodes (22): count, Day, day, done, error, invalid, { live = false, open = $bindable(false), recipe, servings, range, days, todayShort, variant = 'pick', added = 'Wednesday · Dinner' }, meal (+14 more)

### Community 100 - "Requirement: Spot page"
Cohesion: 0.22
Nodes (9): Requirement: Spot page, Scenario: Delete a spot from its page, Scenario: External links open in a new tab, Scenario: Maps link is built from name, address and city, Scenario: Missing address, website and notes hide their rows, Scenario: Spot page makes no external requests, Scenario: Spot page shows hero, panel, rows and actions, Scenario: Spot page without photo shows the placeholder hero (+1 more)

### Community 101 - "Requirement: Plan entries"
Cohesion: 0.07
Nodes (27): MODIFIED Requirements, Requirement: Desktop week states, Requirement: Plan entries, Requirement: Plan on the phone, Requirement: Week view, Scenario: Add a free-text entry, Scenario: Add a recipe entry with the picker, Scenario: Days are stacked on the phone (+19 more)

### Community 102 - "SectionsEditor.svelte"
Cohesion: 0.15
Nodes (12): discardDraft(), addLine(), addSection(), EditorLine, EditorSection, examples, { kind, sections = $bindable() }, nextId() (+4 more)

### Community 103 - "Scope: add-food-spots"
Cohesion: 0.18
Nodes (10): Decisions, Done when, Entity model (confirmed with Rue), Flows, In scope, Non-goals, Problem, Risks (+2 more)

### Community 104 - "Requirement: Spot search and filters"
Cohesion: 0.18
Nodes (11): Requirement: Spot search and filters, Scenario: Filtering by city updates cards and counts, Scenario: Filters offer only values in use, Scenario: No spot match offers to clear filters, Scenario: Search from Eating Out, Scenario: Search spots focuses the spot search, Scenario: Segment counts follow the filters, Scenario: Spot filters combine within the segment (+3 more)

### Community 105 - "Requirement: Spot search and filters"
Cohesion: 0.18
Nodes (11): Requirement: Spot search and filters, Scenario: Filtering by city updates cards and counts, Scenario: Filters offer only values in use, Scenario: No spot match offers to clear filters, Scenario: Search from Eating Out, Scenario: Search spots focuses the spot search, Scenario: Segment counts follow the filters, Scenario: Spot filters combine within the segment (+3 more)

### Community 106 - "Rues Cooking Hub: functional contract"
Cohesion: 0.20
Nodes (9): 10. Gate-1 decisions, 1. Purpose and usage context, 2. Jobs-to-be-done, 6. Copy list, 7. Behavioral `data-*` allow-list, 8. Route coverage check, 9. Graph notes, Rues Cooking Hub: functional contract (+1 more)

### Community 107 - "4. Routes"
Cohesion: 0.17
Nodes (13): 4.10 `/list` Shopping list, 4.11 Non-page endpoints, 4.1 `/` Home, 4.2 `/recipes` Archive, 4.3 `/recipes/new` Import a recipe, 4.4 `/recipes/new/form` Write a recipe, 4.6 The recipe form (used by `/recipes/new` preview, `/recipes/new/form`, `/recipes/[id]/edit`), 4.7 `/recipes/[id]/edit` Edit recipe (+5 more)

### Community 108 - "Requirement: Mockups before feature UI"
Cohesion: 0.20
Nodes (9): MODIFIED Requirements, Requirement: Mockups before feature UI, Scenario: Eating Out mockup loads only local resources, Scenario: Every mockup photo is credited, Scenario: Main screens share one alignment rule, Scenario: Mockup routes are hidden without the test flag, Scenario: Mockup screenshots are produced for both viewports, Scenario: Requested changes revise the mockups (+1 more)

### Community 109 - "Scope: redesign"
Cohesion: 0.14
Nodes (13): Codebase touchpoints, Decisions, Done when, Entities (contract §3, confirm at Gate 0), Flows, In scope, Non-goals, Problem (+5 more)

### Community 110 - "package.mjs"
Cohesion: 0.14
Nodes (14): harness delta spec (ADDED Requirements), harness Specification, E2E projects and isolation (harness), Harness declaration (harness), Package script (harness), Proof commands (harness), lock, lockPath (+6 more)

### Community 111 - "2026-11-03-add-food-spots/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 112 - "ADDED Requirements"
Cohesion: 0.22
Nodes (8): ADDED Requirements, Requirement: Eating Out looks like the approved mockup, Requirement: Spot photo transition, Scenario: Card and spot page share the photo, Scenario: Eating Out matches the approved mockup, Scenario: Reduced motion skips the spot shared element, Scenario: Spot photo carries over smoothly, Scenario: Spot without photo morphs its placeholder

### Community 113 - "Requirement: Top spots"
Cohesion: 0.22
Nodes (8): ADDED Requirements, Requirement: Top spots, Scenario: Fewer than four visited spots shows what exists, Scenario: Home shows Top spots after Recently added, Scenario: No visited spot hides Top spots, Scenario: Top spots look like the approved mockup, Scenario: Top spots query returns the four best visited spots, Scenario: Top spots row lays out like Recently added

### Community 114 - "5. Cross-cutting behavior"
Cohesion: 0.50
Nodes (4): 5. Cross-cutting behavior, Navigation offers Home, Add recipe, Search recipes at every width, Accessibility target WCAG 2.2 AA, Accessibility & Inclusion

### Community 115 - "reducedMotion"
Cohesion: 0.10
Nodes (28): Requirement: Motion module, Scenario: A new list item settles in, Scenario: Clearing checked items at the page end moves no row to buy, Scenario: Menus and dialogs open softly, Scenario: Motion animates only transform and opacity, Scenario: Press states show on an iPhone, Scenario: Reduced motion makes transitions instant, Scenario: Reduced motion opens menus and dialogs instantly (+20 more)

### Community 116 - "updates"
Cohesion: 0.25
Nodes (8): dependency-name, update-types, interval, updates, directory, ignore, package-ecosystem, schedule

### Community 117 - "2026-11-03-add-food-spots/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 118 - "Codebase (explorer reports)"
Cohesion: 0.33
Nodes (5): Codebase (explorer reports), Design system, Mobbin (iOS; apps confirmed: Beli, Places, corner, Swarm, The Infatuation, Google Maps, Mindtrip), Navigation, Research: add-food-spots (explore, 2026-11-02)

### Community 119 - "Requirement: Eating Out list"
Cohesion: 0.25
Nodes (8): Requirement: Eating Out list, Scenario: Default segment follows what exists, Scenario: Eating Out view survives reload and back, Scenario: Empty Eating Out invites the first spot, Scenario: Empty side shows a short line, Scenario: Phone page carries Add spot, Scenario: Visited is the default segment, Scenario: Want to go opens when nothing is visited

### Community 120 - "Review"
Cohesion: 0.14
Nodes (13): Diffstat, Final proof:full, Gate-7 polish pass (0195826..0a2e74b), Layer 1: proof:full, Layer 2: spec coverage, Manual checklist (run: `npm run dev` then http://localhost:5173), Open for Rue at Gate 7 (taste, as built), Review (+5 more)

### Community 121 - "Banned patterns"
Cohesion: 0.07
Nodes (26): accent-word-overuse, animated-blur, avatar-stack, Banned patterns, chunky-display, cream-paper, emoji-icons, explore-showreel-pair (+18 more)

### Community 122 - "Requirement: Eating Out list"
Cohesion: 0.22
Nodes (9): Requirement: Eating Out list, Scenario: Default segment follows what exists, Scenario: Eating Out view survives reload and back, Scenario: Empty Eating Out invites the first spot, Scenario: Empty side shows a short line, Scenario: Phone page carries Add spot, Scenario: Spot search keeps its placeholder whole at every width, Scenario: Visited is the default segment (+1 more)

### Community 123 - "ref_types"
Cohesion: 0.10
Nodes (30): jpeg(), Routes, 3. Eating Out mockup and CC0 photos (taste stop), 5. Spot form: add and edit, 6. Spot page, delete and Mark visited, getSpot(), spotTags(), saveSpotFromForm() (+22 more)

### Community 124 - "Design fingerprint: reference"
Cohesion: 0.06
Nodes (29): Accent sets, App icons, Colour tokens, Composition tokens (`tokens.css`, "Composition (layout.css)"), Content palettes (not UI colour), Design fingerprint: reference, Elevation and glass, How apps consume it (+21 more)

### Community 125 - "Requirement: Local draft of an unsaved recipe"
Cohesion: 0.08
Nodes (24): MODIFIED Requirements, Requirement: Local draft of an unsaved recipe, Requirement: One save action on the recipe form, Requirement: Recipe fields and validation, Requirement: Recipe form states, Scenario: A new recipe form starts with one line, the plate and four suggestions, Scenario: An edited recipe without a title keeps a neutral plate, Scenario: Clearing removes the draft (+16 more)

### Community 126 - "layout-smoke.test.ts"
Cohesion: 0.17
Nodes (10): corePages(), excluded, worstPages(), categories, recipes, slots, TODAY, unbroken (+2 more)

### Community 127 - "SpotFilters.svelte"
Cohesion: 0.09
Nodes (35): 4. Eating Out list: segments, cards, filters, sort and ranks, spotCounts(), spotFacets(), spotTotals(), asPrice(), defaultSort(), defaultStatus(), dropStale() (+27 more)

### Community 128 - "Requirement: Edit spot"
Cohesion: 0.33
Nodes (6): Requirement: Edit spot, Scenario: Editing a deleted spot answers 404, Scenario: Removing the spot photo deletes the image, Scenario: Spot edit changes are saved, Scenario: Switching to Visited requires a score, Scenario: Switching to Want to go clears the score

### Community 129 - "Requirement: Mark visited"
Cohesion: 0.33
Nodes (6): Requirement: Mark visited, Scenario: Cancel leaves the spot unchanged, Scenario: Invalid score keeps the sheet open, Scenario: Mark visited from the spot page, Scenario: Mark visited is refused for a spot that is already visited, Scenario: Mark visited stores status and score

### Community 130 - "Requirement: Eating Out list"
Cohesion: 0.07
Nodes (28): ADDED Requirements, MODIFIED Requirements, REMOVED Requirements, Requirement: Eating Out in the functional contract, Requirement: Eating Out list, Requirement: Eating Out looks like the approved mockup, Requirement: Eating Out on the shared shell, Requirement: Spot page (+20 more)

### Community 131 - "Requirement: Spot sort"
Cohesion: 0.33
Nodes (6): Requirement: Spot sort, Scenario: Name and newest sorts, Scenario: Score sort orders ties by name, Scenario: Segment switch resets an invalid sort, Scenario: Sort defaults per segment, Scenario: Want to go offers no score sort

### Community 132 - "Requirement: Version 0.2.0"
Cohesion: 0.33
Nodes (5): MODIFIED Requirements, RENAMED Requirements, Requirement: Version 0.2.0, Scenario: Package and lockfile carry 0.2.0, Scenario: Release v0.2.0 published

### Community 133 - "Requirement: Edit spot"
Cohesion: 0.33
Nodes (6): Requirement: Edit spot, Scenario: Editing a deleted spot answers 404, Scenario: Removing the spot photo deletes the image, Scenario: Spot edit changes are saved, Scenario: Switching to Visited requires a score, Scenario: Switching to Want to go clears the score

### Community 134 - "Requirement: Mark visited"
Cohesion: 0.33
Nodes (6): Requirement: Mark visited, Scenario: Cancel leaves the spot unchanged, Scenario: Invalid score keeps the sheet open, Scenario: Mark visited from the spot page, Scenario: Mark visited is refused for a spot that is already visited, Scenario: Mark visited stores status and score

### Community 135 - "Requirement: Spot sort"
Cohesion: 0.33
Nodes (6): Requirement: Spot sort, Scenario: Name and newest sorts, Scenario: Score sort orders ties by name, Scenario: Segment switch resets an invalid sort, Scenario: Sort defaults per segment, Scenario: Want to go offers no score sort

### Community 136 - "Requirement: Screen stays awake on the recipe page"
Cohesion: 0.25
Nodes (8): Requirement: Screen stays awake on the recipe page, Scenario: Denied wake lock shows no error, Scenario: Leaving the recipe page releases the wake lock, Scenario: Missing wake lock API changes nothing, Scenario: Recipe page requests a wake lock, Scenario: Screen stays on while cooking, Scenario: Wake lock is requested again after the page was hidden, request()

### Community 137 - "with"
Cohesion: 0.08
Nodes (23): PORT, jobs, nightly-e2e, name, env, name, runs-on, steps (+15 more)

### Community 138 - "hifi/home/Dashboard.svelte"
Cohesion: 0.08
Nodes (24): all, { d, recipes, parts = all }, full, Part, planHref, Props, recipeHref, worst (+16 more)

### Community 139 - "Requirement: List states and one-handed use"
Cohesion: 0.17
Nodes (11): ADDED Requirements, Requirement: Context add on List, Requirement: List states and one-handed use, Scenario: Eighty items in nine aisles stay usable, Scenario: Empty list shows Nothing to buy, Scenario: Item targets are thumb-sized on the phone, Scenario: List item from the Home sheet focuses the add field, Scenario: Long names and amounts wrap (+3 more)

### Community 140 - "RecipeCard"
Cohesion: 0.17
Nodes (8): overflow(), 22. Home: today dashboard, U4: archive and recipe page, Baseline, Coverage, Ledger U4: archive and recipe page, RecipeCard, DAYS

### Community 141 - "2026-11-03-add-food-spots/verification.md"
Cohesion: 0.29
Nodes (6): Diffstat, Layer 1: PORT=4700 npm run proof:full: ok, Layer 2: spec coverage, Manual checklist, Review, Screenshots (untracked, from this run)

### Community 142 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, check, coverage, coverage:e2e, dev, package, prepare (+5 more)

### Community 143 - "icon/+page.svelte"
Cohesion: 0.10
Nodes (5): family, grounds, small, variants, worst

### Community 144 - "AddSlot.svelte"
Cohesion: 0.10
Nodes (18): error, { live = false, open = $bindable(false), where, recipes, variant = 'search', freeText = 'Pizza night', worst = false, onadd }, meta(), minutes(), mode, pick, picked, pool (+10 more)

### Community 145 - "Design System: Design fingerprint"
Cohesion: 0.10
Nodes (20): Accent: one per app, Accessibility, Colors, Components, Design System: Design fingerprint, Do:, Do's and Don'ts, Don't: (+12 more)

### Community 146 - "check-slop.mjs"
Cohesion: 0.11
Nodes (14): args, banned, bannedPath, baselineFlag, checkDecl(), explicitBanned, files, NAMED (+6 more)

### Community 147 - "Scope: build-cooking-hub"
Cohesion: 0.12
Nodes (22): Unit table for parse.ts (g, kg, ml, l, tsp, tbsp, cup, …; families g/kg, ml/l), Research: Mobbin references, Feature references (Crouton, Recime, NYT Cooking, Julienne, Centr), Motion references (card → detail, check-off fill-strike-move, drag ghost), Visual references (Daylight, Crouton glass tab bar, Apple News hero, pillowtalk bento), Scope: build-cooking-hub, Entity model (Recipe n:m Tag, PlanEntry, ShoppingItem, CategoryMemory), R1 sharp is a native dependency (+14 more)

### Community 148 - "Requirement: Recipe form states"
Cohesion: 0.18
Nodes (10): ADDED Requirements, Requirement: One save action on the recipe form, Requirement: Recipe form states, Scenario: A new recipe form starts with one line, the plate and four suggestions, Scenario: An edited recipe without a title keeps a neutral plate, Scenario: Fifty ingredient lines stay usable, Scenario: HEIC photo the server cannot read is rejected, Scenario: Recipe form has one Save recipe (+2 more)

### Community 149 - "Explore notes: redesign (gate 3), running log"
Cohesion: 0.20
Nodes (9): Decisions (Rue, 2026-11-14), Explore notes: redesign (gate 3), running log, Explorer findings, Round 2 (Rue, 2026-11-14), Round 3 (Rue, 2026-11-14), Round 4 (Rue, 2026-11-14), Round 5 (Rue, 2026-11-14), Round 6 (Rue, 2026-11-14) (+1 more)

### Community 150 - "shell/Button.svelte"
Cohesion: 0.03
Nodes (76): Accessibility, Worst-case data, data, Props, shown, { title, tone = 'ok', icon, children, actions }, { form, cancelTo, saving = false, worst = false }, Props (+68 more)

### Community 151 - "2026-11-17-redesign/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 152 - "Requirement: Tag manager states"
Cohesion: 0.20
Nodes (9): ADDED Requirements, MODIFIED Requirements, Requirement: Free tags, Requirement: Tag manager states, Scenario: Duplicate tag name reuses the existing tag, Scenario: Long tag names wrap in the manager, Scenario: Merge reports both names, Scenario: New tag created while editing a recipe (+1 more)

### Community 153 - "RecipeFormDraft"
Cohesion: 0.40
Nodes (4): Contracts, Goals / Non-Goals, Risks / Trade-offs, RecipeFormDraft

### Community 154 - "2026-11-17-redesign/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 155 - "Coverage report: replaced e2e files"
Cohesion: 0.13
Nodes (19): header(), pinActions(), nav(), Coverage report: replaced e2e files, Run time, before and after, S10 cuts: CSS, geometry and motion, Scenarios left with weaker proof, for Gate 2, U2: deleted files, server tier by scenario mapping (+11 more)

### Community 156 - "Requirement: Area navigation"
Cohesion: 0.12
Nodes (15): ADDED Requirements, MODIFIED Requirements, Requirement: Area navigation, Requirement: Search recipes focuses the search field, Scenario: Active area is marked, Scenario: Compact tab bar shows icons only, Scenario: Desktop shows the top pill nav, Scenario: Nav marks the open area (+7 more)

### Community 157 - "Requirement: Add spot form"
Cohesion: 0.17
Nodes (12): Requirement: Add spot form, Scenario: Empty name blocks saving a spot, Scenario: Leaving the spot form with unsaved changes asks first, Scenario: Leaving the untouched spot form does not ask, Scenario: New spot defaults to Want to go, Scenario: Price level can be cleared, Scenario: Score field appears only for Visited, Scenario: Spot created with all fields (+4 more)

### Community 158 - "overlays/MoveTo.svelte"
Cohesion: 0.12
Nodes (15): key(), { legend, options, value = $bindable(), columns, narrow, compact = false, focused }, onkey(), Option, Props, currentName, Day, day (+7 more)

### Community 159 - "Requirement: Add spot form"
Cohesion: 0.17
Nodes (12): Requirement: Add spot form, Scenario: Empty name blocks saving a spot, Scenario: Leaving the spot form with unsaved changes asks first, Scenario: Leaving the untouched spot form does not ask, Scenario: New spot defaults to Want to go, Scenario: Price level can be cleared, Scenario: Score field appears only for Visited, Scenario: Spot created with all fields (+4 more)

### Community 160 - "Requirement: Cook view on the phone"
Cohesion: 0.13
Nodes (14): ADDED Requirements, MODIFIED Requirements, Requirement: Cook view on the phone, Requirement: Hero motion, Scenario: Card and recipe page share the hero image, Scenario: Cook view shows every part on the phone, Scenario: Cooking from the phone reads well, Scenario: Ingredients and method side by side from 768 px (+6 more)

### Community 161 - "MODIFIED Requirements"
Cohesion: 0.10
Nodes (20): MODIFIED Requirements, REMOVED Requirements, Requirement: Accessibility floor, Requirement: App icon, Requirement: Chrome cursor, Requirement: Redesign mockups, Requirement: Self-hosted fonts, Requirement: Shared dialogs, menus and status notices (+12 more)

### Community 162 - "toast.svelte.ts"
Cohesion: 0.18
Nodes (15): 15. Dialogs, menus and status notices, dismiss(), DURATION, pause(), resume(), start(), timers, Toast (+7 more)

### Community 163 - "Requirement: Servings scaling on the recipe page"
Cohesion: 0.10
Nodes (20): MODIFIED Requirements, Requirement: Cook view on the phone, Requirement: Hero motion, Requirement: Servings scaling on the recipe page, Scenario: Card and recipe page share the hero image, Scenario: Cook view shows every part on the phone, Scenario: Cooking from the phone reads well, Scenario: Invalid scale target leaves the line unchanged (+12 more)

### Community 164 - "ci.yml"
Cohesion: 0.11
Nodes (18): uses, with, concurrency, cancel-in-progress, group, jobs, checks, security-baseline (+10 more)

### Community 165 - "Requirement: Servings scaling on the recipe page"
Cohesion: 0.15
Nodes (12): ADDED Requirements, Requirement: No planned status on the recipe page, Requirement: Servings scaling on the recipe page, Scenario: Invalid scale target leaves the line unchanged, Scenario: Invalid scale value is rejected, Scenario: Lines without quantity and the recipe's own servings stay unchanged, Scenario: Planned recipe shows no planned status, Scenario: Scale control updates the ingredients (+4 more)

### Community 166 - "ui/Icon.svelte"
Cohesion: 0.10
Nodes (13): AreaLink, { open, title, usage, onclose }, submitting, {
		id,
		title,
		favourite,
		variant = 'glass',
		class: cls = ''
	}, pressed, choices, { open = $bindable(), onchoose, onclose }, Props (+5 more)

### Community 167 - "FilterBar.svelte"
Cohesion: 0.11
Nodes (24): Archive sort label renamed to Total time, Scenarios, chips, bar(), group(), named(), none, Screen (+16 more)

### Community 168 - "Requirement: Proof commands"
Cohesion: 0.29
Nodes (6): MODIFIED Requirements, Requirement: Proof commands, Scenario: Proof fails on a failing check, Scenario: Proof-full runs e2e on an isolated database, Scenario: Proof prints test names and passes, Scenario: Proof runs the fingerprint guards

### Community 169 - "Requirement: Spot page"
Cohesion: 0.22
Nodes (9): Requirement: Spot page, Scenario: Delete a spot from its page, Scenario: External links open in a new tab, Scenario: Maps link is built from name, address and city, Scenario: Missing address, website and notes hide their rows, Scenario: Spot page makes no external requests, Scenario: Spot page shows hero, panel, rows and actions, Scenario: Spot page without photo shows the placeholder hero (+1 more)

### Community 170 - "sheet/Sheet.svelte"
Cohesion: 0.29
Nodes (4): closing, { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, Props, uid

### Community 171 - "Requirement: Local draft of an unsaved recipe"
Cohesion: 0.18
Nodes (10): ADDED Requirements, Requirement: Local draft of an unsaved recipe, Scenario: Clearing removes the draft, Scenario: Draft comparison ignores key order and a malformed draft is not loaded, Scenario: Draft round-trips through storage, Scenario: Draft survives a reload, Scenario: Imported preview survives a reload, Scenario: Save and discard clear the draft (+2 more)

### Community 172 - "Redesign references — Cooking Hub"
Cohesion: 0.33
Nodes (5): C1 Phone bottom bar: 4-5 tabs + separate round context "+", C2 Recipe cooking view (phone): servings scaling, method steps, C3 Weekly meal plan (7 days x slots), phone and desktop, moving entries, C4 Shopping list by aisle, tick-off, "checked" group, Redesign references — Cooking Hub

### Community 173 - "hifi/plan/PlanScreen.svelte"
Cohesion: 0.12
Nodes (10): notices, notify(), copy, hasToday, { kind = 'current' }, past, Props, self (+2 more)

### Community 174 - "Requirement: Version 0.4.0"
Cohesion: 0.33
Nodes (5): MODIFIED Requirements, RENAMED Requirements, Requirement: Version 0.4.0, Scenario: Package and lockfile carry 0.4.0, Scenario: Release v0.4.0 published

### Community 175 - "2026-11-13-gate-1-decisions/flow.yaml"
Cohesion: 0.20
Nodes (9): base, decisions, gate0, gate1, gate2, learnings, release, track (+1 more)

### Community 176 - "2026-11-13-gate-1-decisions/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 177 - "Requirement: Import states on every width"
Cohesion: 0.40
Nodes (4): ADDED Requirements, Requirement: Import states on every width, Scenario: Import states render at three widths, Scenario: Long link and title stay usable in the import

### Community 178 - "wire/list/states/+page.svelte"
Cohesion: 0.12
Nodes (14): ListItem, { dock = false }, { item, state = 'idle', error, below }, Props, all, bare, count, done (+6 more)

### Community 179 - "Requirement: E2E projects and isolation"
Cohesion: 0.12
Nodes (16): Requirement: E2E projects and isolation, Scenario: A phone-dependent test without a tag fails the guard, Scenario: A replacement worker starts on its own port, Scenario: A stale worker database is removed, Scenario: A taken port is refused, Scenario: A test tagged phone and both fails the guard, Scenario: App is hydrated before tests interact, Scenario: CI runs three workers, local runs two (+8 more)

### Community 180 - "e2e-tags.test.ts"
Cohesion: 0.16
Nodes (11): Listed, listed, nightlyExcluded, nightlyOnly, phoneAndBoth(), sizeList, sizeMatrixWithoutNightly(), smokeAndNightly() (+3 more)

### Community 182 - "overlays/AddFromPlan.svelte"
Cohesion: 0.12
Nodes (12): error, from, { live = false, open = $bindable(false), variant = 'default', onadd }, message, Props, range, to, touched (+4 more)

### Community 183 - "wire/plan/data.ts"
Cohesion: 0.20
Nodes (10): MockEntry, { label, entries, width = '12rem', target, dragging, before, below, open }, Props, PlanEntry, PlanView, servingsText(), SLOTS, { entry, state = 'idle', below } (+2 more)

### Community 184 - "Requirement: Test-only routes"
Cohesion: 0.25
Nodes (7): MODIFIED Requirements, Requirement: Test-only routes, Scenario: Reset leaves an empty archive with the starter tags, Scenario: Seed returns the ids of what it inserted, Scenario: Seeded spots carry their photos, Scenario: Test clock sets today, Scenario: Test routes answer 404 without the test flag

### Community 185 - "Requirement: Sort"
Cohesion: 0.25
Nodes (7): MODIFIED Requirements, Requirement: Sort, Scenario: Newest first by default, Scenario: Sort by title, Scenario: Sort by total time puts recipes without time last, Scenario: Sort choice in the archive, Scenario: Total time label

### Community 186 - "MODIFIED Requirements"
Cohesion: 0.14
Nodes (13): MODIFIED Requirements, Requirement: Desktop top bar, Requirement: Main navigation, Requirement: Phone bar, Scenario: Active area is derived for sub-routes, Scenario: Current area pill is marked on the phone, Scenario: Navigation reports the scrolled state, Scenario: One Main navigation at every width (+5 more)

### Community 187 - "e2e/wake-lock.test.ts"
Cohesion: 0.10
Nodes (10): Design fingerprint, Harness, Learnings, Rues Cooking Hub, Specs, stays(), recipe, Wake (+2 more)

### Community 188 - "2026-11-13-gate-1-decisions/verification.md"
Cohesion: 0.33
Nodes (5): Diffstat (origin/main...flow/gate-1-decisions), Layer 1: proof:full, Layer 2: spec coverage, Manual checklist, Screenshots

### Community 189 - "Requirement: Test-only routes"
Cohesion: 0.15
Nodes (13): MODIFIED Requirements, Requirement: Harness declaration, Requirement: Proof commands, Requirement: Test-only routes, Scenario: Harness declared with merge and tag policy, Scenario: Proof fails on a failing check, Scenario: Proof prints test names and passes, Scenario: Proof runs the fingerprint guards (+5 more)

### Community 190 - "Requirement: Today dashboard states"
Cohesion: 0.15
Nodes (12): MODIFIED Requirements, Requirement: Today dashboard states, Requirement: Top spots, Scenario: Empty list and no favourite on Home, Scenario: Fewer than three visited spots shows what exists, Scenario: Home shows the today dashboard, Scenario: Home shows Top spots after Recently added, Scenario: No recipes shows the welcome state (+4 more)

### Community 191 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, @playwright/test@^1.64.0, svelte@^5.57.2, svelte-check@^4.7.6, @sveltejs/kit@^3.0.1, @sveltejs/vite-plugin-svelte@^7.3.1, @types/node@^26.6.5, vite@^8.3.4 (+5 more)

### Community 192 - "Item.svelte"
Cohesion: 0.17
Nodes (8): Error and danger style (no new colours), amount, {
		item,
		done = false,
		editing = false,
		moving = false,
		error = null,
		onedit,
		oncancel,
		onmove,
		submitCheck,
		submitEdit
	}, ownPart, planPart, rise(), { onkeep, ondiscard }, scrim()

### Community 193 - "ci-test-overhaul/tasks.md"
Cohesion: 0.17
Nodes (11): 7. Home "Top spots" and version 0.2.0, Baseline, Verdict per test, 1. CI check names, failure artifact, nightly and runbook, 3. Component tier spike and coverage tooling, 4. Archive and recipe page, 5. Recipe form and import, 6. Plan and shopping list (+3 more)

### Community 194 - "ADDED Requirements"
Cohesion: 0.17
Nodes (11): ADDED Requirements, Requirement: Coverage evidence, Requirement: E2E waits on conditions, Scenario: A condition that must not happen is held over a window, Scenario: Coverage diff names lines lost by a replacement, Scenario: Coverage is not a CI gate, Scenario: No fixed waits in e2e, Scenario: No wall-clock timing in e2e (+3 more)

### Community 195 - "SpotForm.component.test.ts"
Cohesion: 0.18
Nodes (4): Screen, show(), emptySpot(), { data, form }

### Community 196 - "wire/plan/states/+page.svelte"
Cohesion: 0.17
Nodes (9): Item, { name, items, radio = false, width = '16rem' }, deleted, five, free, longText, one, query (+1 more)

### Community 197 - "Requirement: Spot photo transition"
Cohesion: 0.40
Nodes (5): Requirement: Spot photo transition, Scenario: Card and spot page share the photo, Scenario: Reduced motion skips the spot shared element, Scenario: Spot photo carries over smoothly, Scenario: Spot without photo morphs its placeholder

### Community 198 - "Scope: ci-test-overhaul (rollout)"
Cohesion: 0.18
Nodes (10): Codebase touchpoints (explorers, origin/main 2026-12-09), Decisions, Done when, Flows, Model (pilot, confirmed by Rue: "reuse its decisions"), Non-goals, Problem, Risks (+2 more)

### Community 199 - "2026-11-13-gate-1-decisions/tasks.md"
Cohesion: 0.40
Nodes (4): 2. Servings scaling, 3. Draft storage, 4. Verify, 5. Hand-off to the redesign (not built here)

### Community 200 - "Requirement: Spot ranks"
Cohesion: 0.40
Nodes (5): Requirement: Spot ranks, Scenario: Equal scores share a rank, Scenario: Other sorts show no rank, Scenario: Ranks recount within the filters, Scenario: Ranks show while sorted by score

### Community 201 - "overlays/Button.svelte"
Cohesion: 0.20
Nodes (8): glyph, Props, round, { variant = 'default', size = 'm', icon, label, disabled = false, pressed, expanded, href, grow = false, children }, Props, { title, context, label, alert = false, wide = false, children, actions }, IconName, { name }

### Community 202 - "ci-test-overhaul/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 204 - "wire/plan/Picker.svelte"
Cohesion: 0.20
Nodes (8): id, { label, value = '', placeholder, hint, error, type = 'text', inputmode, hideLabel = false, suffix, focused = false }, Props, minutes(), Props, { recipes, state = 'idle', query = '', hint = true, scroll = true }, shown, sorted

### Community 205 - "menu/Menu.svelte"
Cohesion: 0.40
Nodes (3): menu, MenuItem, {
		name,
		items,
		radio = false,
		icon,
		onselect
	}

### Community 206 - "4.5 `/recipes/[id]` Recipe page"
Cohesion: 0.67
Nodes (3): 4.5 `/recipes/[id]` Recipe page, Recipe page planned status dropped, Servings scaling on the recipe page (scaleIngredient, view only)

### Community 207 - "ci-test-overhaul/design.md"
Cohesion: 0.22
Nodes (8): Context, Goals / Non-Goals, Migration Plan, Open Questions, Post-merge checklist, Proof-line assignment (S13), Risks / Trade-offs, S11 spike result

### Community 209 - "list.test.ts"
Cohesion: 0.83
Nodes (3): category(), row(), toBuy()

### Community 210 - "Requirements"
Cohesion: 0.20
Nodes (9): eating-out Specification, Purpose, Requirement: Eating Out in the functional contract, Requirement: Eating Out on the shared shell, Requirements, Scenario: Contract covers Eating Out, Scenario: Product names five areas, Scenario: Spot pages keep their behaviour (+1 more)

### Community 211 - "FeaturedStack.component.test.ts"
Cohesion: 0.36
Nodes (8): counter(), front(), next(), previous(), recipes(), region(), Screen, stack()

### Community 213 - "runner"
Cohesion: 0.29
Nodes (7): runner, on, workflow_call, description, required, type, inputs

### Community 214 - "list-plan.test.ts"
Cohesion: 0.83
Nodes (3): row(), rows(), toBuy()

### Community 215 - "Requirement: Spot storage"
Cohesion: 0.29
Nodes (7): Requirement: Spot storage, Scenario: Deleting a spot removes its photo and tag links, Scenario: Duplicate spot names are allowed, Scenario: Invalid spot rows are refused by the database, Scenario: Spot tag names are reused ignoring case, Scenario: Spot tags stay apart from recipe tags, Scenario: Unused spot tag drops out

### Community 216 - "ci-test-overhaul/flow.yaml"
Cohesion: 0.29
Nodes (6): base, gate0, gate1, learnings, track, triage

### Community 217 - "Requirement: List states and one-handed use"
Cohesion: 0.29
Nodes (6): MODIFIED Requirements, Requirement: List states and one-handed use, Scenario: Eighty items in nine aisles stay usable, Scenario: Empty list shows Nothing to buy, Scenario: Only checked items, Scenario: Ticking off one-handed feels right in the shop

### Community 218 - "new/form/+page.svelte"
Cohesion: 0.33
Nodes (3): draft, tags, { data, form }

### Community 219 - "stage.svelte.ts"
Cohesion: 0.33
Nodes (4): photo, stage, useStage(), { data, form }

### Community 220 - "wire/plan/PlanScreen.svelte"
Cohesion: 0.29
Nodes (3): { kind = 'current', picker = 'idle' }, Props, view

### Community 221 - "Requirement: Component tests"
Cohesion: 0.33
Nodes (6): Requirement: Component tests, Scenario: A component that imports app modules renders with mocks, Scenario: A Svelte transition completes in a component test, Scenario: Component test packages move with vitest, Scenario: Component tests run in Chromium in proof, Scenario: The component project stays under a minute

### Community 222 - "Requirement: Test tags and tiers"
Cohesion: 0.33
Nodes (6): Requirement: Test tags and tiers, Scenario: A size matrix without nightly fails the guard, Scenario: A test tagged smoke and nightly fails the guard, Scenario: Critical journeys are tagged smoke, Scenario: Long matrix tests are tagged nightly, Scenario: Throw-away tests are gone

### Community 223 - "Requirement: Tests at the lowest tier"
Cohesion: 0.33
Nodes (6): Requirement: Tests at the lowest tier, Scenario: A replaced e2e file is deleted only after its replacement covers it, Scenario: Core pages do not scroll sideways, Scenario: Core pages have no serious accessibility violations, Scenario: Every scenario of the change names a passing test, Scenario: Journeys stay end to end

### Community 224 - "viewTransition"
Cohesion: 0.40
Nodes (6): Requirement: Page transitions, Scenario: Area change uses a view transition, Scenario: Browser without View Transitions navigates instantly, Scenario: Page transition looks calm, Scenario: Reduced motion skips the page transition, viewTransition()

### Community 225 - "Requirement: Tag manager states"
Cohesion: 0.33
Nodes (5): MODIFIED Requirements, Requirement: Tag manager states, Scenario: Long tag names stay reachable in the manager, Scenario: Merge reports both names, Scenario: No tags shows the empty state

### Community 226 - "workflows.test.ts"
Cohesion: 0.40
Nodes (3): files, gate(), read()

### Community 227 - "[id]/page.component.test.ts"
Cohesion: 0.40
Nodes (3): open(), recipePage(), Screen

### Community 228 - "Requirement: Spot ranks"
Cohesion: 0.40
Nodes (5): Requirement: Spot ranks, Scenario: Equal scores share a rank, Scenario: Other sorts show no rank, Scenario: Ranks recount within the filters, Scenario: Ranks show while sorted by score

### Community 229 - "Ledger U5: recipe form and import"
Cohesion: 0.40
Nodes (4): Baseline (task 5.1), Coverage, Ledger U5: recipe form and import, Scenarios

### Community 230 - "Ledger U6: plan and shopping list"
Cohesion: 0.40
Nodes (4): Baseline, Ledger U6: plan and shopping list, Scenarios, Verdict per test

### Community 231 - "Requirement: E2E failure diagnosis"
Cohesion: 0.40
Nodes (5): Requirement: E2E failure diagnosis, Scenario: A test red twice stays red, Scenario: A test that passes on retry is flaky, not red, Scenario: CI retries a failing e2e test once, Scenario: Local e2e runs do not retry

### Community 232 - "coverage-diff.mjs"
Cohesion: 0.50
Nodes (4): after, before, covered(), repoPath()

### Community 233 - "MODIFIED Requirements"
Cohesion: 0.50
Nodes (3): MODIFIED Requirements, Requirement: Live parse preview, Scenario: Parse preview updates while typing

### Community 234 - "MODIFIED Requirements"
Cohesion: 0.50
Nodes (3): MODIFIED Requirements, Requirement: Import states on every width, Scenario: Long link and title stay usable in the import

### Community 236 - "markdown-it (Markdown, raw HTML disabled)"
Cohesion: 0.67
Nodes (3): markdown-it (Markdown, raw HTML disabled), @types/markdown-it@^14.2.0, @types/markdown-it

## Ambiguous Edges - Review These
- `app.html document shell` → `Wait for html[data-hydrated] before interacting`  [AMBIGUOUS]
  src/app.html · relation: conceptually_related_to

## Knowledge Gaps
- **45 isolated node(s):** `$app/tsconfig`, `E2E import fixture: Plum crumble (category/keywords tags)`, `E2E import fixture: Lemon tart (HowToStep, times, description)`, `Import fixture: Butter Chicken (RecipeTin Eats, Yoast @graph)`, `Import fixture: Best Chocolate Chip Cookies (Allrecipes, top-level array, Recipe+NewsArticle type)` (+40 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2617 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `spots()` connect `spots` to `vitest`, `server/spots.ts`, `nav.ts`, `Requirement: Spot storage`, `reset`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `$app/tsconfig`, `E2E import fixture: Plum crumble (category/keywords tags)`, `E2E import fixture: Lemon tart (HowToStep, times, description)` to the rest of the system?**
  _45 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Requirement: Featured stack` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Why does `ADDED Requirements` connect `ADDED Requirements` to `Requirement: Edit spot`, `Requirement: Mark visited`, `Requirement: Spot sort`, `Requirement: Spot page`, `Requirement: Spot ranks`, `Requirement: Spot storage`, `Requirement: Spot search and filters`, `(app)/+page.svelte`, `Requirement: Eating Out list`, `formatScore`, `Requirement: Add spot form`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `schema.org Recipe JSON-LD` be split into smaller, more focused modules?**
  _Cohesion score 0.056025369978858354 - nodes in this community are weakly interconnected._
- **Why does `U3 CI, release workflow and the Ship runbook` connect `Tasks: build-cooking-hub (units 1–20)` to `release Specification`, `ci.yml`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `app.html document shell` and `Wait for html[data-hydrated] before interacting`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._