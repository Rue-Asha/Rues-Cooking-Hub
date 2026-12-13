# Graph Report - ci-overhaul  (2026-12-13)

## Corpus Check
- 565 files · ~403,395 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .css 7, .woff2 6, (none) 2)

## Summary
- 4609 nodes · 8834 edges · 265 communities (251 shown, 14 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 614 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bb63f400`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Tasks: build-cooking-hub (units 1–20)
- Requirement: Featured stack
- schema.org Recipe JSON-LD
- bump
- package.json
- copy.ts
- ADDED Requirements
- vitest
- Requirement: Main navigation
- 3. Entities
- import.ts
- (app)/+page.svelte
- Product
- recipes/new/+page.svelte
- (app)/list/+page.svelte
- recipes/save.ts
- FeaturedStack.svelte
- recipes/RecipeForm.svelte
- (app)/plan/+page.svelte
- types.ts
- Requirement: CI workflow
- RecipePicker.svelte
- getDb
- Requirement: Plan entries
- journey.test.ts
- helpers.ts
- ref_types
- Proposal: build-cooking-hub
- motion.test.ts
- reset
- Archive.svelte
- recipes/AddToPlan.svelte
- lib/plan/Entry.svelte
- Frame.svelte
- plan.ts
- wire/list/states/+page.svelte
- ImageField.svelte
- Design: build-cooking-hub
- Requirement: Local draft of an unsaved recipe
- steps
- MenuButton.svelte
- wire/form/RecipeForm.svelte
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
- archive Specification
- lib/shell/PhoneBar.svelte
- Requirement: Plan on the phone
- spots-form.test.ts
- open
- hifi/overlays/Icon.svelte
- Cards.svelte
- featured.test.ts
- e2e/fixtures.ts
- 2026-10-20-build-cooking-hub/flow.yaml
- rules
- SpotForm.svelte
- recipes/tags/+page.svelte
- MODIFIED Requirements
- wire/overlays/+page.svelte
- tsconfig.json
- Explore decisions (build-cooking-hub)
- Requirement: Area navigation
- recipes/[id]/+page.svelte
- hifi/plan/data.ts
- 2026-11-17-redesign/tasks.md
- ref_node_sqlite
- shopping.ts
- Lentil Soup Mockup Photo
- Penne Arrabbiata Mockup Photo
- Pumpkin Soup Mockup Photo
- Ricotta Pancakes Mockup Photo
- Sourdough Mockup Photo
- Spaghetti Pomodoro Mockup Photo
- Village Salad Mockup Photo
- Yoghurt Bowl Mockup Photo
- app.d.ts
- hifi/shell/links.ts
- Requirement: Servings scaling on the recipe page
- hifi/plan/Week.svelte
- Requirement: CI workflow
- #lib
- Requirement: E2E projects and isolation
- Requirement: Score input and display
- MODIFIED Requirements
- archive-filters.test.ts
- Requirement: Spot storage
- motion.ts
- Decisions
- draft.ts
- redesign/fixtures.ts
- release Specification
- overlays/AddToPlan.svelte
- mapsUrl
- release.yml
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
- Requirement: Spot photo transition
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
- Coverage report: replaced e2e files
- Design fingerprint: reference
- Requirement: Test-only routes
- layout-smoke.test.ts
- spots/query.test.ts
- Requirement: Edit spot
- ADDED Requirements
- Requirement: Spot page
- Requirement: Spot sort
- Requirement: Version 0.2.0
- Requirement: Edit spot
- Requirement: Mark visited
- Requirement: Spot sort
- Requirement: Screen stays awake on the recipe page
- nightly-e2e
- hifi/home/Dashboard.svelte
- Requirement: List states and one-handed use
- RecipeCard.svelte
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
- formatAmounts
- 2026-11-17-redesign/flow.yaml
- nav
- Requirement: Area navigation
- Requirement: Add spot form
- overlays/MoveTo.svelte
- Requirement: Add spot form
- Requirement: Cook view on the phone
- Requirement: Today dashboard states
- toast.svelte.ts
- Requirement: Add spot form
- checks
- Requirement: Servings scaling on the recipe page
- ui/Icon.svelte
- (app)/recipes/+page.svelte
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
- ADDED Requirements
- SpotCard.svelte
- e2e-tags.test.ts
- recipes/wake-lock.test.ts
- overlays/AddFromPlan.svelte
- wire/plan/data.ts
- Requirement: Test-only routes
- Requirement: Sort
- SpotFilters.svelte
- e2e/nav.test.ts
- 2026-11-13-gate-1-decisions/verification.md
- Layer 2: spec coverage (249 scenarios: 96 unit, 125 e2e, 28 manual; no gaps)
- Decisions
- devDependencies
- button/Button.svelte
- 2026-12-10-ci-test-overhaul/tasks.md
- 2026-11-17-redesign/design.md
- SpotForm.component.test.ts
- Scope: ci-test-overhaul (rollout)
- MODIFIED Requirements
- hifi/plan/states/+page.svelte
- 2026-11-13-gate-1-decisions/tasks.md
- Requirement: Spot ranks
- steps
- MODIFIED Requirements
- (app)/+layout.svelte
- list-states.component.test.ts
- menu/Menu.svelte
- 4.5 `/recipes/[id]` Recipe page
- with
- Mockup photo credits for /__mockups (Openverse, CC0)
- harness Specification
- Requirements
- FeaturedStack.component.test.ts
- parseScore
- @playwright/test
- spots
- Requirement: Eating Out list
- 2026-12-10-ci-test-overhaul/design.md
- new/form/+page.svelte
- stage.svelte.ts
- 2026-12-10-ci-test-overhaul/proposal.md
- Requirement: The tarball is smoke-tested before anything is published
- Requirement: Release workflow
- scaleIngredient
- viewTransition
- (app)/eating-out/+page.svelte
- workflows.test.ts
- [id]/page.component.test.ts
- Requirement: Spot ranks
- 2026-12-10-ci-test-overhaul/flow.yaml
- Requirement: Eating Out list
- MarkVisited.svelte
- coverage-diff.mjs
- pad
- Rues Cooking Hub
- self-hosted-runner
- markdown-it (Markdown, raw HTML disabled)
- publish
- @axe-core/playwright
- ADDED Requirements
- Requirement: List states and one-handed use
- vite.config.ts
- Requirement: Score input and display
- Requirement: Spot cards
- Requirement: Component tests
- Requirement: Test tags and tiers
- Requirement: Tests at the lowest tier
- Requirement: Tag manager states
- ci-overhaul/proposal.md
- select/Select.svelte
- build
- smoke
- 0003_food_spots.sql
- Ledger U5: recipe form and import
- Ledger U6: plan and shopping list
- Requirement: E2E failure diagnosis
- MODIFIED Requirements
- MODIFIED Requirements
- Requirement: Release runbook
- smoke.sh
- Ledger U2: e2e contract
- closeMenu
- @types/node@^26.6.5
- check-tag.sh

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 99 edges
2. `vitest` - 72 edges
3. `svelte` - 71 edges
4. `test` - 57 edges
5. `reset()` - 54 edges
6. `open()` - 51 edges
7. `seed()` - 48 edges
8. `MockData` - 43 edges
9. `@playwright/test` - 42 edges
10. `reducedMotion()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Harness` --references--> `stays()`  [INFERRED]
  AGENTS.md → e2e/helpers.ts
- `Coverage` --references--> `slideOut()`  [INFERRED]
  openspec/changes/archive/2026-12-10-ci-test-overhaul/ledger/U5.md → src/lib/motion.ts
- `Scenarios` --references--> `spotTags()`  [INFERRED]
  openspec/changes/archive/2026-12-10-ci-test-overhaul/ledger/U7.md → src/lib/server/spots.ts
- `Scenario: Featured query returns the seven newest recipes` --references--> `featuredRecipes()`  [INFERRED]
  openspec/changes/archive/2026-12-10-ci-test-overhaul/specs/archive/spec.md → src/lib/server/recipes.ts
- `Scenario: Tag filter requires all tags on the server` --references--> `listRecipes()`  [INFERRED]
  openspec/changes/archive/2026-12-10-ci-test-overhaul/specs/archive/spec.md → src/lib/server/recipes.ts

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

## Communities (265 total, 14 thin omitted)

### Community 0 - "Tasks: build-cooking-hub (units 1–20)"
Cohesion: 0.41
Nodes (21): Tasks: build-cooking-hub (units 1–20), U1 Establish the harness and app foundation, U10 App shell: navigation and page transitions, U11 Recipe form, images and editing, U12 Archive grid, filters, search, sort and favourites, U13 Plan week view, entries and copy week, U14 Import flow, U15 Recipe page (+13 more)

### Community 1 - "Requirement: Featured stack"
Cohesion: 0.05
Nodes (41): MODIFIED Requirements, Requirement: Archive list, Requirement: Archive states, Requirement: Featured stack, Requirement: Filters, Requirement: Recipe list pages by 24, Requirement: Sort, Requirement: Tag filter shows eight tags first (+33 more)

### Community 2 - "schema.org Recipe JSON-LD"
Cohesion: 0.06
Nodes (39): E2E_APP_DIR (e2e against unpacked tarball in CI), E2E reset helper and /__test/* routes (COOKING_HUB_TEST=1), npm run package (release tarball + sha256), OpenSpec capability specs (archive, recipe-import, meal-plan, shopping-list, ...), Playwright projects phone (390x844 touch) and desktop (1280x800), npm run proof (svelte-check, build, vitest), npm run proof:full (proof + Playwright e2e), Rues Cooking Hub (project) (+31 more)

### Community 3 - "bump"
Cohesion: 0.17
Nodes (12): name, needs, secrets, uses, with, bump, app_id, app_private_key (+4 more)

### Community 4 - "package.json"
Cohesion: 0.13
Nodes (14): dependencies, sharp@^0.35.5, @sveltejs/vite-plugin-svelte@^7.3.1, @vitest/coverage-v8@^5.0.5, engines, node, imports, #lib (+6 more)

### Community 5 - "copy.ts"
Cohesion: 0.24
Nodes (6): Types contract (src/lib/types.ts), COPY, tagsShowAll(), contract, copyList, { data, form }

### Community 6 - "ADDED Requirements"
Cohesion: 0.04
Nodes (44): ADDED Requirements, MODIFIED Requirements, REMOVED Requirements, Requirement: Accessibility floor, Requirement: App icon, Requirement: Chrome cursor, Requirement: Contract states and English copy, Requirement: Light warm tokens (+36 more)

### Community 7 - "vitest"
Cohesion: 0.04
Nodes (44): jpeg(), vitest, contract, copySection, product, walk(), loadConfig(), runWithCiRetries() (+36 more)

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
Nodes (24): Scenario: Only fields and the user's own writing are selectable, at, confirming, direction, message, {
		open,
		monday,
		today,
		existing,
		sources,
		onclose
	}, source, submitting (+16 more)

### Community 12 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 13 - "recipes/new/+page.svelte"
Cohesion: 0.09
Nodes (18): describedby, {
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
	}, Props, uid, blank, { data, form }, duplicate, edited (+10 more)

### Community 14 - "(app)/list/+page.svelte"
Cohesion: 0.06
Nodes (32): stagger(), arrive(), closeEdit(), { data }, done, editError, editing, flipped (+24 more)

### Community 15 - "recipes/save.ts"
Cohesion: 0.10
Nodes (29): jpeg(), Data layer, Recipe images (recipes), ImageError, minutes(), Resolved, resolveImage(), savedLocation() (+21 more)

### Community 16 - "FeaturedStack.svelte"
Cohesion: 0.10
Nodes (21): Shared hero view transition recipe-hero-<id>, Verification: build-cooking-hub, Follow-up: hard-coded animation durations outside tokens, Follow-up: 310+ digit minutes/servings → Infinity → uncaught ValidationError (500), Layer 1: proof:full green (381 passed, 29 skipped by design), Manual checklist for Rue (motion feel, real import, release on GitHub), Review rounds 1–2 (fresh-context reviewer findings and fixes), Hero motion (recipe-detail) (+13 more)

### Community 17 - "recipes/RecipeForm.svelte"
Cohesion: 0.07
Nodes (29): cookMinutes, description, discardDraft(), dismissed, {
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
	}, formDraft(), guard, imagePicked (+21 more)

### Community 18 - "(app)/plan/+page.svelte"
Cohesion: 0.07
Nodes (28): 23. Remove the old styling, accessibility floor, graph, Board, ghost(), grabbed(), land(), placed(), placeKey(), setBoard() (+20 more)

### Community 19 - "types.ts"
Cohesion: 0.11
Nodes (27): add(), isNew(), known, onKeydown(), suggestions, {
		tags,
		selected = $bindable(),
		pending = $bindable()
	}, fold(), AddFromPlanResult (+19 more)

### Community 20 - "Requirement: CI workflow"
Cohesion: 0.06
Nodes (30): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: CI workflow, Requirement: Nightly e2e workflow, Requirement: Release runbook, Requirement: Required check on main, Requirement: Version 0.4.1 (+22 more)

### Community 21 - "RecipePicker.svelte"
Cohesion: 0.07
Nodes (29): getBoard(), recipes, current, dayName, error, focus(), keep, mode (+21 more)

### Community 22 - "getDb"
Cohesion: 0.09
Nodes (49): Favourites (archive), Edit and delete (recipes), Recipe fields and validation (recipes), add(), tagId(), getDb(), recipe(), recipe() (+41 more)

### Community 23 - "Requirement: Plan entries"
Cohesion: 0.07
Nodes (27): MODIFIED Requirements, Requirement: Desktop week states, Requirement: Plan entries, Requirement: Plan on the phone, Requirement: Week view, Scenario: Add a free-text entry, Scenario: Add a recipe entry with the picker, Scenario: Days are stacked on the phone (+19 more)

### Community 24 - "journey.test.ts"
Cohesion: 0.12
Nodes (12): dirs, FixtureServer, jpeg(), page(), startFixtureServer(), calm(), field(), importIt() (+4 more)

### Community 25 - "helpers.ts"
Cohesion: 0.21
Nodes (11): allEntries(), entries(), expectNoEntries(), setToday(), slot(), SLOT_LABELS, WEEKDAYS, boxes() (+3 more)

### Community 26 - "ref_types"
Cohesion: 0.16
Nodes (12): 1. Vendor fingerprint 1.0.0, slop baseline and the redesign mockup scaffold, setTestToday(), resetDb(), requireTestFlag(), testFlag(), load(), run(), POST() (+4 more)

### Community 27 - "Proposal: build-cooking-hub"
Cohesion: 0.13
Nodes (28): Proposal: build-cooking-hub, Done criteria (mockups approved, proof:full green, v0.1.0 released), Home S32, Meal plan S23–S27, Recipe archive S9–S22, home delta spec (ADDED Requirements), ingredients delta spec (ADDED Requirements), meal-plan delta spec (ADDED Requirements) (+20 more)

### Community 28 - "motion.test.ts"
Cohesion: 0.16
Nodes (12): bezier(), animatedProperties(), files, node, offenders(), primitives, sourceFiles(), srcDir (+4 more)

### Community 29 - "reset"
Cohesion: 0.10
Nodes (6): reset(), seed(), main(), tile(), seedPancakes(), full

### Community 30 - "Archive.svelte"
Cohesion: 0.09
Nodes (21): active, { all, tags, start = {}, worst = false, featured = $bindable(0) }, expanded, fav, flipped, fold(), isFav(), limit (+13 more)

### Community 31 - "recipes/AddToPlan.svelte"
Cohesion: 0.11
Nodes (16): added, count, date, days, direction, error, fmt(), formId (+8 more)

### Community 32 - "lib/plan/Entry.svelte"
Cohesion: 0.13
Nodes (12): board, close(), dragging, { entry }, error, keep, mode, onkeydown() (+4 more)

### Community 33 - "Frame.svelte"
Cohesion: 0.03
Nodes (68): Contracts, plan(), missing, MockData, { area, children, plus = 'shown', photo, photoName }, closeSheet(), hifi, hifiSheet (+60 more)

### Community 34 - "plan.ts"
Cohesion: 0.10
Nodes (43): Plan entries (meal-plan), addDays(), fromUtc(), isIsoDate(), toUtc(), weekDays(), weekStart(), ValidationError (+35 more)

### Community 35 - "wire/list/states/+page.svelte"
Cohesion: 0.07
Nodes (23): AISLES, alias, Group, itemsText(), ListItem, ListView, { view }, { kind = 'list', dock = false } (+15 more)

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

### Community 37 - "Design: build-cooking-hub"
Cohesion: 0.09
Nodes (24): Gate 1 planner additions (a, c–g accepted; German units declined), Design: build-cooking-hub, Alignment rule: one centred 1200px column, Components: GlassPanel, PillNav, ArrowButton, RoundNav, Card, Chip, Button, Kicker, Counter, Tile, ImagePlaceholder, Motion set table (S7, S8, S15, S16, S18, S21, S22, S31), Palette: cream/sand ground, olive + brick accents, one dark tile, glass, RecipeForm + saveFromForm shared by manual form and import preview, Design risks R1–R8 and mitigations (+16 more)

### Community 38 - "Requirement: Local draft of an unsaved recipe"
Cohesion: 0.08
Nodes (24): MODIFIED Requirements, Requirement: Local draft of an unsaved recipe, Requirement: One save action on the recipe form, Requirement: Recipe fields and validation, Requirement: Recipe form states, Scenario: A new recipe form starts with one line, the plate and four suggestions, Scenario: An edited recipe without a title keeps a neutral plate, Scenario: Clearing removes the draft (+16 more)

### Community 39 - "steps"
Cohesion: 0.11
Nodes (18): env, name, runs-on, steps, PORT, jobs, build-and-test, if (+10 more)

### Community 40 - "MenuButton.svelte"
Cohesion: 0.20
Nodes (5): expanded, { label, name, items, radio = false, align = 'end', sheet, onpick, children }, Props, sheetOpen, uid

### Community 41 - "wire/form/RecipeForm.svelte"
Cohesion: 0.04
Nodes (65): MockTag, Parsed, parsedText(), parseLine(), UNITS, Errors, fileName, hasImage (+57 more)

### Community 42 - "0002_core.sql"
Cohesion: 0.18
Nodes (17): tags, category_memory, images, ingredient_lines, plan_entries, plan_entries_day, recipe_tags, recipes (+9 more)

### Community 43 - "hifi/list/ListScreen.svelte"
Cohesion: 0.05
Nodes (35): mockData(), AISLES, alias, itemsText(), listFor(), ListItem, ListView, afp (+27 more)

### Community 44 - "Requirement: Featured stack"
Cohesion: 0.06
Nodes (32): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: Archive list, Requirement: Archive states, Requirement: Featured stack, Requirement: Recipe list pages by 24, Requirement: Tag filter shows eight tags first (+24 more)

### Community 45 - "svelte"
Cohesion: 0.05
Nodes (33): svelte, Props, { title, body, heading = 'h2', action }, ariaCurrent, Props, selectable, { title, meta, value, href, onclick, current = false, selected, leading, action }, { onoutroend } (+25 more)

### Community 46 - "component.ts"
Cohesion: 0.07
Nodes (16): blank, blank, props, FormDraft, appPage, forms, { freshPage }, navigation (+8 more)

### Community 47 - "eating-out/[id]/+page.svelte"
Cohesion: 0.09
Nodes (20): actionsEl, before, closeMenu(), { data }, deleting, host, initial, items (+12 more)

### Community 48 - "Requirement: Today dashboard"
Cohesion: 0.07
Nodes (28): ADDED Requirements, MODIFIED Requirements, RENAMED Requirements, Requirement: Today dashboard, Requirement: Today dashboard states, Requirement: Top spots, Scenario: Dashboard falls back to the first recipe entry of today, Scenario: Dashboard matches the signed-off hi-fi (+20 more)

### Community 49 - "hifi/overlays/+page.svelte"
Cohesion: 0.11
Nodes (16): { live = false, open = $bindable(false), title, kicker, body, verb, cancel = 'Cancel', onconfirm }, Props, aisles, data, days, entryTitle, freeText, itemName (+8 more)

### Community 50 - "server/spots.ts"
Cohesion: 0.07
Nodes (66): Schema — `migrations/0003_food_spots.sql` ⚠ irreversible on Rue's database once deployed, 1. Spot data layer, migration and test routes (contract), 3. Eating Out mockup and CC0 photos (taste stop), 4. Eating Out list: segments, cards, filters, sort and ranks, 5. Spot form: add and edit, 6. Spot page, delete and Mark visited, @sveltejs/kit, blankToNull() (+58 more)

### Community 51 - "plan/MoveTo.svelte"
Cohesion: 0.17
Nodes (9): Place, current, date, {
		entry,
		days,
		today,
		onmove,
		onclose
	}, slot, start, title, unchanged (+1 more)

### Community 52 - "archive Specification"
Cohesion: 0.46
Nodes (8): Archive state in the URL (?tags, fav, q, sort), archive delta spec (ADDED Requirements), archive Specification, Archive grid (archive), Featured stack (archive), Filters (archive), Search (archive), Sort (archive)

### Community 53 - "lib/shell/PhoneBar.svelte"
Cohesion: 0.21
Nodes (13): struck(), 18. Plan: desktop week, phone days, context "+", 19. Shopping list and context "+", addHref(), contextAdd(), registerContextAdd(), takeAddFlag(), nav (+5 more)

### Community 54 - "Requirement: Plan on the phone"
Cohesion: 0.07
Nodes (28): ADDED Requirements, MODIFIED Requirements, Requirement: Context add on Plan, Requirement: Desktop week states, Requirement: Plan on the phone, Requirement: Week view, Scenario: A day turns compact once its last entry is gone, Scenario: Days are stacked on the phone (+20 more)

### Community 55 - "spots-form.test.ts"
Cohesion: 0.16
Nodes (4): recipeCount(), rows(), tagNamesOf(), sharp

### Community 56 - "open"
Cohesion: 0.22
Nodes (9): open(), category(), row(), toBuy(), openCopy(), imageCount(), newForm(), recipes() (+1 more)

### Community 57 - "hifi/overlays/Icon.svelte"
Cohesion: 0.10
Nodes (17): describedby, { label, value = $bindable(''), hint, error, variant = 'pill', type = 'text', icon, suffix, hideLabel = false, id = uid, ...rest }, Props, uid, IconName, { name, size = 18 }, paths, Item (+9 more)

### Community 58 - "Cards.svelte"
Cohesion: 0.06
Nodes (37): MockLine, MockRecipeFull, Hide, Props, { recipe, start = {}, hide = {}, head = false, bar = true, worst = false }, scaled, Hide, noIngredients (+29 more)

### Community 59 - "featured.test.ts"
Cohesion: 0.20
Nodes (3): counter(), front(), stack()

### Community 60 - "e2e/fixtures.ts"
Cohesion: 0.23
Nodes (13): basePort, dataBeforeBoot, Server, test, names, Contracts, assertPortFree(), removeStaleDb() (+5 more)

### Community 61 - "2026-10-20-build-cooking-hub/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 62 - "rules"
Cohesion: 0.25
Nodes (7): context, rules, design, proposal, specs, tasks, schema

### Community 63 - "SpotForm.svelte"
Cohesion: 0.08
Nodes (26): edges(), NAVIGATION_CANCELLED, pill(), address, city, dismissed, {
		draft,
		tags,
		errors = {},
		notice = null,
		cancelHref = '/eating-out'
	}, guard (+18 more)

### Community 64 - "recipes/tags/+page.svelte"
Cohesion: 0.12
Nodes (8): busy, confirming, { data }, editing, error, note, target, used

### Community 65 - "MODIFIED Requirements"
Cohesion: 0.10
Nodes (20): MODIFIED Requirements, REMOVED Requirements, Requirement: Accessibility floor, Requirement: App icon, Requirement: Chrome cursor, Requirement: Redesign mockups, Requirement: Self-hosted fonts, Requirement: Shared dialogs, menus and status notices (+12 more)

### Community 66 - "wire/overlays/+page.svelte"
Cohesion: 0.06
Nodes (31): glyph, Props, round, { variant = 'default', size = 'm', icon, label, disabled = false, pressed, expanded, href, grow = false, children }, { legend, options, columns, compact = false }, Option, Props, Props (+23 more)

### Community 67 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): $app/tsconfig, compilerOptions, strict, exclude, extends, include

### Community 68 - "Explore decisions (build-cooking-hub)"
Cohesion: 0.10
Nodes (13): Explore decisions (build-cooking-hub), Food Spots area (split off), Non-goals (Food Spots, Homelab, cook mode, PWA, login, dark mode, …), Research: Homelab deploy path, Homelab-side steps (LXC, role, playbook, host_vars), nginx :80 → app, plain HTTP, no TLS, Runtime env contract (HOST, PORT, DATABASE_PATH, PROTOCOL_HEADER), sqlite_backups cover .db files only (+5 more)

### Community 69 - "Requirement: Area navigation"
Cohesion: 0.09
Nodes (22): ADDED Requirements, MODIFIED Requirements, Requirement: Area-aware header actions, Requirement: Area navigation, Requirement: Desktop header fits at 1024 px, Scenario: Active area is marked, Scenario: Active pill lands on Eating Out, Scenario: Compact tab bar shows icons only (+14 more)

### Community 70 - "recipes/[id]/+page.svelte"
Cohesion: 0.05
Nodes (29): actionsEl, alert, before, clamped, { data }, deleting, field, ingredientCount (+21 more)

### Community 71 - "hifi/plan/data.ts"
Cohesion: 0.10
Nodes (18): MockEntry, { label, entries, width = '12rem', target, dragging, before, menu, form }, Props, entriesText(), initial(), PlanEntry, PlanView, plate() (+10 more)

### Community 72 - "2026-11-17-redesign/tasks.md"
Cohesion: 0.11
Nodes (17): 10. Gate 5: master icon, 11. ⛔ Gate 5 review and sign-off (human stop), 12. ⛔ Build preconditions (human stop, orchestrator), 14. Shell navigation: top bar, phone bar, context "+", recipe actions, guard, 16. Recipes archive, 17. Recipe page: cook view and keep-awake, 20. Import, recipe form, edit and tags, 21. Eating Out on the new shell and components (+9 more)

### Community 74 - "shopping.ts"
Cohesion: 0.09
Nodes (41): Server function stubs and owners (U5–U19), Add from plan (shopping-list), FRACTION_VALUE, NUMBER, number(), parseIngredient(), QuantityUnit, readQuantity() (+33 more)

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

### Community 84 - "hifi/shell/links.ts"
Cohesion: 0.06
Nodes (45): Buttons, Cards, rows, toasts, Components, Fields, Menu, Phone dock, scrolled bar, detail actions, Primitives, Screen skeleton (+37 more)

### Community 85 - "Requirement: Servings scaling on the recipe page"
Cohesion: 0.10
Nodes (20): MODIFIED Requirements, Requirement: Cook view on the phone, Requirement: Hero motion, Requirement: Servings scaling on the recipe page, Scenario: Card and recipe page share the hero image, Scenario: Cook view shows every part on the phone, Scenario: Cooking from the phone reads well, Scenario: Invalid scale target leaves the line unchanged (+12 more)

### Community 86 - "hifi/plan/Week.svelte"
Cohesion: 0.11
Nodes (10): addOpen, days, days7, moveOpen, moving, movingEntry, shown, target (+2 more)

### Community 87 - "Requirement: CI workflow"
Cohesion: 0.12
Nodes (17): Requirement: CI workflow, Scenario: A failed run uploads the report and traces, Scenario: A green run uploads no report, Scenario: A pick job that fails still runs the checks, Scenario: A red CI run has a downloadable trace, Scenario: Check jobs wait for the pick, Scenario: CI e2e ports stay clear of the runner instances, Scenario: CI is green on the change's PR (+9 more)

### Community 88 - "#lib"
Cohesion: 0.05
Nodes (52): 2. Nav area, divider and area-aware header actions, activeArea(), Area, AreaLink, areas, HeaderAction, HeaderActions, headerActions() (+44 more)

### Community 89 - "Requirement: E2E projects and isolation"
Cohesion: 0.12
Nodes (16): Requirement: E2E projects and isolation, Scenario: A phone-dependent test without a tag fails the guard, Scenario: A replacement worker starts on its own port, Scenario: A stale worker database is removed, Scenario: A taken port is refused, Scenario: A test tagged phone and both fails the guard, Scenario: App is hydrated before tests interact, Scenario: CI runs three workers, local runs two (+8 more)

### Community 90 - "Requirement: Score input and display"
Cohesion: 0.29
Nodes (7): Requirement: Score input and display, Scenario: Invalid score keeps the other values, Scenario: Invalid scores are rejected, Scenario: Score field uses the decimal keyboard, Scenario: Score is stored without drift, Scenario: Scores display with two decimals and a dot, Scenario: Valid scores parse to hundredths

### Community 91 - "MODIFIED Requirements"
Cohesion: 0.14
Nodes (13): MODIFIED Requirements, Requirement: Desktop top bar, Requirement: Main navigation, Requirement: Phone bar, Scenario: Active area is derived for sub-routes, Scenario: Current area pill is marked on the phone, Scenario: Navigation reports the scrolled state, Scenario: One Main navigation at every width (+5 more)

### Community 93 - "Requirement: Spot storage"
Cohesion: 0.29
Nodes (7): Requirement: Spot storage, Scenario: Deleting a spot removes its photo and tag links, Scenario: Duplicate spot names are allowed, Scenario: Invalid spot rows are refused by the database, Scenario: Spot tag names are reused ignoring case, Scenario: Spot tags stay apart from recipe tags, Scenario: Unused spot tag drops out

### Community 94 - "motion.ts"
Cohesion: 0.10
Nodes (25): Coverage, Ledger U4: archive and recipe page, Coverage, arrive(), arriveInPlace(), easeInOut, flipOnPage(), flipOptions() (+17 more)

### Community 95 - "Decisions"
Cohesion: 0.09
Nodes (23): name(), Components, Context, Contracts, Copy (`src/lib/copy.ts`, unit 1; corrections after the mockup stop: unit 4 only), Decisions, Desktop header fit (S17), Form save — `src/lib/spots/save.ts` (server-only imports, used from `+page.server.ts`) (+15 more)

### Community 96 - "draft.ts"
Cohesion: 0.17
Nodes (17): 1. Contracts, Review, clearDraft(), DraftStorage, isDraftWorthKeeping(), isFormShape(), isSections(), isStrings() (+9 more)

### Community 97 - "redesign/fixtures.ts"
Cohesion: 0.07
Nodes (28): AISLES, buildWeek(), DAYS, emptySets, emptySlots(), MockAisle, MockHome, MockItem (+20 more)

### Community 98 - "release Specification"
Cohesion: 0.15
Nodes (15): version, concurrency, cancel-in-progress, group, name, on, pull_request, branches (+7 more)

### Community 99 - "overlays/AddToPlan.svelte"
Cohesion: 0.11
Nodes (13): count, Day, day, done, error, invalid, { live = false, open = $bindable(false), recipe, servings, range, days, todayShort, variant = 'pick', added = 'Wednesday · Dinner' }, meal (+5 more)

### Community 100 - "mapsUrl"
Cohesion: 0.17
Nodes (13): Requirement: Spot page, Scenario: Delete a spot from its page, Scenario: External links open in a new tab, Scenario: Maps link is built from name, address and city, Scenario: Missing address, website and notes hide their rows, Scenario: Spot page makes no external requests, Scenario: Spot page shows hero, panel, rows and actions, Scenario: Spot page without photo shows the placeholder hero (+5 more)

### Community 101 - "release.yml"
Cohesion: 0.17
Nodes (12): permissions, name, permissions, runs-on, jobs, check-tag, name, on (+4 more)

### Community 102 - "SectionsEditor.svelte"
Cohesion: 0.12
Nodes (14): describedby, { label, value = $bindable(''), rows = 3, hint, error, hideLabel = false, id = uid, ...rest }, Props, uid, addLine(), addSection(), EditorLine, EditorSection (+6 more)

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
Cohesion: 0.07
Nodes (22): runner, name, on, workflow_call, permissions, contents, description, required (+14 more)

### Community 111 - "2026-11-03-add-food-spots/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 112 - "Requirement: Spot photo transition"
Cohesion: 0.40
Nodes (5): Requirement: Spot photo transition, Scenario: Card and spot page share the photo, Scenario: Reduced motion skips the spot shared element, Scenario: Spot photo carries over smoothly, Scenario: Spot without photo morphs its placeholder

### Community 113 - "Requirement: Top spots"
Cohesion: 0.22
Nodes (8): ADDED Requirements, Requirement: Top spots, Scenario: Fewer than four visited spots shows what exists, Scenario: Home shows Top spots after Recently added, Scenario: No visited spot hides Top spots, Scenario: Top spots look like the approved mockup, Scenario: Top spots query returns the four best visited spots, Scenario: Top spots row lays out like Recently added

### Community 114 - "5. Cross-cutting behavior"
Cohesion: 0.50
Nodes (4): 5. Cross-cutting behavior, Navigation offers Home, Add recipe, Search recipes at every width, Accessibility target WCAG 2.2 AA, Accessibility & Inclusion

### Community 115 - "reducedMotion"
Cohesion: 0.09
Nodes (29): Requirement: Motion module, Scenario: A new list item settles in, Scenario: Clearing checked items at the page end moves no row to buy, Scenario: Menus and dialogs open softly, Scenario: Motion animates only transform and opacity, Scenario: Press states show on an iPhone, Scenario: Reduced motion makes transitions instant, Scenario: Reduced motion opens menus and dialogs instantly (+21 more)

### Community 116 - "updates"
Cohesion: 0.25
Nodes (8): patterns, actions, interval, updates, directory, groups, package-ecosystem, schedule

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
Cohesion: 0.25
Nodes (8): Requirement: Eating Out list, Scenario: Default segment follows what exists, Scenario: Eating Out view survives reload and back, Scenario: Empty Eating Out invites the first spot, Scenario: Empty side shows a short line, Scenario: Phone page carries Add spot, Scenario: Visited is the default segment, Scenario: Want to go opens when nothing is visited

### Community 123 - "Coverage report: replaced e2e files"
Cohesion: 0.15
Nodes (11): Coverage report: replaced e2e files, Run time, before and after, Scenarios left with weaker proof, for Gate 2, U2: deleted files, server tier by scenario mapping, U5: recipe form and import, U6: plan and shopping list, U7: Eating Out, Coverage (+3 more)

### Community 124 - "Design fingerprint: reference"
Cohesion: 0.10
Nodes (19): Accent sets, App icons, Colour tokens, Composition tokens (`tokens.css`, "Composition (layout.css)"), Content palettes (not UI colour), Design fingerprint: reference, Elevation and glass, How apps consume it (+11 more)

### Community 125 - "Requirement: Test-only routes"
Cohesion: 0.15
Nodes (13): MODIFIED Requirements, Requirement: Harness declaration, Requirement: Proof commands, Requirement: Test-only routes, Scenario: Harness declared with merge and tag policy, Scenario: Proof fails on a failing check, Scenario: Proof prints test names and passes, Scenario: Proof runs the fingerprint guards (+5 more)

### Community 126 - "layout-smoke.test.ts"
Cohesion: 0.17
Nodes (9): corePages(), excluded, worstPages(), categories, recipes, slots, TODAY, unbroken (+1 more)

### Community 127 - "spots/query.test.ts"
Cohesion: 0.26
Nodes (10): asPrice(), defaultSort(), defaultStatus(), hasSpotFilters(), parseSpotQuery(), sortsFor(), switchStatus(), parse() (+2 more)

### Community 128 - "Requirement: Edit spot"
Cohesion: 0.33
Nodes (6): Requirement: Edit spot, Scenario: Editing a deleted spot answers 404, Scenario: Removing the spot photo deletes the image, Scenario: Spot edit changes are saved, Scenario: Switching to Visited requires a score, Scenario: Switching to Want to go clears the score

### Community 129 - "ADDED Requirements"
Cohesion: 0.20
Nodes (9): ADDED Requirements, Requirement: Eating Out looks like the approved mockup, Requirement: Mark visited, Scenario: Cancel leaves the spot unchanged, Scenario: Eating Out matches the approved mockup, Scenario: Invalid score keeps the sheet open, Scenario: Mark visited from the spot page, Scenario: Mark visited is refused for a spot that is already visited (+1 more)

### Community 130 - "Requirement: Spot page"
Cohesion: 0.18
Nodes (10): MODIFIED Requirements, REMOVED Requirements, Requirement: Eating Out looks like the approved mockup, Requirement: Spot page, Scenario: Delete a spot from its page, Scenario: Missing address, website and notes hide their rows, Scenario: Spot page makes no external requests, Scenario: Spot page shows hero, panel, rows and actions (+2 more)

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

### Community 137 - "nightly-e2e"
Cohesion: 0.06
Nodes (32): PORT, jobs, nightly-e2e, pick, name, env, if, name (+24 more)

### Community 138 - "hifi/home/Dashboard.svelte"
Cohesion: 0.05
Nodes (47): MockDay, MockRecipe, MockSpot, all, { d, recipes, parts = all }, full, Part, planHref (+39 more)

### Community 139 - "Requirement: List states and one-handed use"
Cohesion: 0.17
Nodes (11): ADDED Requirements, Requirement: Context add on List, Requirement: List states and one-handed use, Scenario: Eighty items in nine aisles stay usable, Scenario: Empty list shows Nothing to buy, Scenario: Item targets are thumb-sized on the phone, Scenario: List item from the Home sheet focuses the add field, Scenario: Long names and amounts wrap (+3 more)

### Community 140 - "RecipeCard.svelte"
Cohesion: 0.11
Nodes (10): overflow(), 22. Home: today dashboard, U4: archive and recipe page, Baseline, grow(), fit(), { recipe, named = true }, tags (+2 more)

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
Cohesion: 0.11
Nodes (23): Unit table for parse.ts (g, kg, ml, l, tsp, tbsp, cup, …; families g/kg, ml/l), sharp (image downscaling dependency), Research: Mobbin references, Feature references (Crouton, Recime, NYT Cooking, Julienne, Centr), Motion references (card → detail, check-off fill-strike-move, drag ghost), Visual references (Daylight, Crouton glass tab bar, Apple News hero, pillowtalk bento), Scope: build-cooking-hub, Entity model (Recipe n:m Tag, PlanEntry, ShoppingItem, CategoryMemory) (+15 more)

### Community 148 - "Requirement: Recipe form states"
Cohesion: 0.18
Nodes (10): ADDED Requirements, Requirement: One save action on the recipe form, Requirement: Recipe form states, Scenario: A new recipe form starts with one line, the plate and four suggestions, Scenario: An edited recipe without a title keeps a neutral plate, Scenario: Fifty ingredient lines stay usable, Scenario: HEIC photo the server cannot read is rejected, Scenario: Recipe form has one Save recipe (+2 more)

### Community 149 - "Explore notes: redesign (gate 3), running log"
Cohesion: 0.20
Nodes (9): Decisions (Rue, 2026-11-14), Explore notes: redesign (gate 3), running log, Explorer findings, Round 2 (Rue, 2026-11-14), Round 3 (Rue, 2026-11-14), Round 4 (Rue, 2026-11-14), Round 5 (Rue, 2026-11-14), Round 6 (Rue, 2026-11-14) (+1 more)

### Community 150 - "shell/Button.svelte"
Cohesion: 0.02
Nodes (102): Accessibility, Worst-case data, describedby, {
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
	}, Props, uid, Props, shown (+94 more)

### Community 151 - "2026-11-17-redesign/proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 152 - "Requirement: Tag manager states"
Cohesion: 0.20
Nodes (9): ADDED Requirements, MODIFIED Requirements, Requirement: Free tags, Requirement: Tag manager states, Scenario: Duplicate tag name reuses the existing tag, Scenario: Long tag names wrap in the manager, Scenario: Merge reports both names, Scenario: New tag created while editing a recipe (+1 more)

### Community 153 - "formatAmounts"
Cohesion: 0.22
Nodes (9): Context, Contracts, Decisions, Goals / Non-Goals, Risks / Trade-offs, RecipeFormDraft, unsavedGuard(), formatAmounts() (+1 more)

### Community 154 - "2026-11-17-redesign/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 155 - "nav"
Cohesion: 0.22
Nodes (13): header(), pinActions(), nav(), S10 cuts: CSS, geometry and motion, Test disposition, Baseline, Coverage, Ledger U8: shell, navigation, design system and home (+5 more)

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

### Community 161 - "Requirement: Today dashboard states"
Cohesion: 0.15
Nodes (12): MODIFIED Requirements, Requirement: Today dashboard states, Requirement: Top spots, Scenario: Empty list and no favourite on Home, Scenario: Fewer than three visited spots shows what exists, Scenario: Home shows the today dashboard, Scenario: Home shows Top spots after Recently added, Scenario: No recipes shows the welcome state (+4 more)

### Community 162 - "toast.svelte.ts"
Cohesion: 0.18
Nodes (15): 15. Dialogs, menus and status notices, dismiss(), DURATION, pause(), resume(), start(), timers, Toast (+7 more)

### Community 163 - "Requirement: Add spot form"
Cohesion: 0.17
Nodes (12): Requirement: Add spot form, Scenario: Empty name blocks saving a spot, Scenario: Leaving the spot form with unsaved changes asks first, Scenario: Leaving the untouched spot form does not ask, Scenario: New spot defaults to Want to go, Scenario: Price level can be cleared, Scenario: Score field appears only for Visited, Scenario: Spot created with all fields (+4 more)

### Community 164 - "checks"
Cohesion: 0.11
Nodes (18): if, needs, uses, with, jobs, checks, pick, security-baseline (+10 more)

### Community 165 - "Requirement: Servings scaling on the recipe page"
Cohesion: 0.15
Nodes (12): ADDED Requirements, Requirement: No planned status on the recipe page, Requirement: Servings scaling on the recipe page, Scenario: Invalid scale target leaves the line unchanged, Scenario: Invalid scale value is rejected, Scenario: Lines without quantity and the recipe's own servings stay unchanged, Scenario: Planned recipe shows no planned status, Scenario: Scale control updates the ingredients (+4 more)

### Community 166 - "ui/Icon.svelte"
Cohesion: 0.10
Nodes (11): Shared Sheet dialog (bottom sheet on phone), closing, {
		open,
		title,
		label = title,
		kicker,
		onclose,
		children,
		actions
	}, { open, title, usage, onclose }, submitting, {
		id,
		title,
		favourite,
		variant = 'glass',
		class: cls = ''
	}, pressed, { open, name, onclose } (+3 more)

### Community 167 - "(app)/recipes/+page.svelte"
Cohesion: 0.06
Nodes (40): Archive sort label renamed to Total time, Scenarios, chips, bar(), group(), named(), none, Screen (+32 more)

### Community 168 - "Requirement: Proof commands"
Cohesion: 0.29
Nodes (6): MODIFIED Requirements, Requirement: Proof commands, Scenario: Proof fails on a failing check, Scenario: Proof-full runs e2e on an isolated database, Scenario: Proof prints test names and passes, Scenario: Proof runs the fingerprint guards

### Community 169 - "Requirement: Spot page"
Cohesion: 0.25
Nodes (8): Requirement: Spot page, Scenario: Delete a spot from its page, Scenario: External links open in a new tab, Scenario: Missing address, website and notes hide their rows, Scenario: Spot page makes no external requests, Scenario: Spot page shows hero, panel, rows and actions, Scenario: Spot page without photo shows the placeholder hero, Scenario: Unknown spot answers 404

### Community 170 - "sheet/Sheet.svelte"
Cohesion: 0.14
Nodes (8): closing, { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, Props, uid, describedby, { label, value = $bindable(''), rows = 3, hint, error, hideLabel = false, id = uid, ...rest }, Props, uid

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

### Community 178 - "ADDED Requirements"
Cohesion: 0.17
Nodes (11): ADDED Requirements, Requirement: Coverage evidence, Requirement: E2E waits on conditions, Scenario: A condition that must not happen is held over a window, Scenario: Coverage diff names lines lost by a replacement, Scenario: Coverage is not a CI gate, Scenario: No fixed waits in e2e, Scenario: No wall-clock timing in e2e (+3 more)

### Community 179 - "SpotCard.svelte"
Cohesion: 0.24
Nodes (8): spotHeroName(), locationText(), PRICES, priceText(), hasMeta, place, { spot, named = true }, tags

### Community 180 - "e2e-tags.test.ts"
Cohesion: 0.16
Nodes (11): Listed, listed, nightlyExcluded, nightlyOnly, phoneAndBoth(), sizeList, sizeMatrixWithoutNightly(), smokeAndNightly() (+3 more)

### Community 182 - "overlays/AddFromPlan.svelte"
Cohesion: 0.09
Nodes (15): error, from, { live = false, open = $bindable(false), variant = 'default', onadd }, message, Props, range, to, touched (+7 more)

### Community 183 - "wire/plan/data.ts"
Cohesion: 0.07
Nodes (28): Slot, PlanDay, { label, entries, width = '12rem', target, dragging, before, below, open }, Props, minutes(), PlanDay, PlanEntry, planFor() (+20 more)

### Community 184 - "Requirement: Test-only routes"
Cohesion: 0.25
Nodes (7): MODIFIED Requirements, Requirement: Test-only routes, Scenario: Reset leaves an empty archive with the starter tags, Scenario: Seed returns the ids of what it inserted, Scenario: Seeded spots carry their photos, Scenario: Test clock sets today, Scenario: Test routes answer 404 without the test flag

### Community 185 - "Requirement: Sort"
Cohesion: 0.25
Nodes (7): MODIFIED Requirements, Requirement: Sort, Scenario: Newest first by default, Scenario: Sort by title, Scenario: Sort by total time puts recipes without time last, Scenario: Sort choice in the archive, Scenario: Total time label

### Community 186 - "SpotFilters.svelte"
Cohesion: 0.18
Nodes (7): SPOT_SORTS, chips, {
		facets,
		query,
		onquery,
		segment
	}, lead, q, rank(), sent

### Community 187 - "e2e/nav.test.ts"
Cohesion: 0.09
Nodes (17): Dialog, dialogs, mainNav(), openNav(), phoneBar(), plus(), posture(), stays() (+9 more)

### Community 188 - "2026-11-13-gate-1-decisions/verification.md"
Cohesion: 0.33
Nodes (5): Diffstat (origin/main...flow/gate-1-decisions), Layer 1: proof:full, Layer 2: spec coverage, Manual checklist, Screenshots

### Community 190 - "Decisions"
Cohesion: 0.20
Nodes (10): carriedName(), makeLong(), placeholderRoom(), Decisions, Diffstat vs origin/main, Layer 1: `PORT=5320 VITEST_MAX_WORKERS=4 npm run proof:full` (exit 0), Layer 2: spec coverage, Manual checklist (Gate 2) (+2 more)

### Community 191 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, markdown-it@^15.0.3, @playwright/test@^1.64.0, svelte@^5.57.2, svelte-check@^4.7.6, @sveltejs/kit@^3.0.1, typescript@^6.0.3, vite@^8.3.4 (+7 more)

### Community 192 - "button/Button.svelte"
Cohesion: 0.09
Nodes (18): Error and danger style (no new colours), dark, inert, Props, {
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
	}, busy, from, message (+10 more)

### Community 193 - "2026-12-10-ci-test-overhaul/tasks.md"
Cohesion: 0.17
Nodes (11): 7. Home "Top spots" and version 0.2.0, Baseline, Verdict per test, 1. CI check names, failure artifact, nightly and runbook, 3. Component tier spike and coverage tooling, 4. Archive and recipe page, 5. Recipe form and import, 6. Plan and shopping list (+3 more)

### Community 194 - "2026-11-17-redesign/design.md"
Cohesion: 0.18
Nodes (10): Context, Decisions, Family moves per surface (brief for every hi-fi and build unit), From scope (gate 3, Rue), Gate log, Goals / Non-Goals, Migration Plan, Open Questions (+2 more)

### Community 195 - "SpotForm.component.test.ts"
Cohesion: 0.18
Nodes (4): Screen, show(), emptySpot(), { data, form }

### Community 196 - "Scope: ci-test-overhaul (rollout)"
Cohesion: 0.18
Nodes (10): Codebase touchpoints (explorers, origin/main 2026-12-09), Decisions, Done when, Flows, Model (pilot, confirmed by Rue: "reuse its decisions"), Non-goals, Problem, Risks (+2 more)

### Community 197 - "MODIFIED Requirements"
Cohesion: 0.18
Nodes (11): MODIFIED Requirements, Requirement: Dependabot, Requirement: Nightly e2e workflow, Requirement: Required check on main, Requirement: Version 0.4.2, Scenario: A red nightly opens nothing, Scenario: Nightly runs every e2e test, Scenario: One grouped monthly actions entry (+3 more)

### Community 198 - "hifi/plan/states/+page.svelte"
Cohesion: 0.18
Nodes (7): deleted, five, longText, one, query, text, view

### Community 199 - "2026-11-13-gate-1-decisions/tasks.md"
Cohesion: 0.40
Nodes (4): 2. Servings scaling, 3. Draft storage, 4. Verify, 5. Hand-off to the redesign (not built here)

### Community 200 - "Requirement: Spot ranks"
Cohesion: 0.40
Nodes (5): Requirement: Spot ranks, Scenario: Equal scores share a rank, Scenario: Other sorts show no rank, Scenario: Ranks recount within the filters, Scenario: Ranks show while sorted by score

### Community 201 - "steps"
Cohesion: 0.36
Nodes (10): steps, steps, GH_TOKEN, steps, steps, env, name, run (+2 more)

### Community 202 - "MODIFIED Requirements"
Cohesion: 0.20
Nodes (9): MODIFIED Requirements, REMOVED Requirements, Requirement: Eating Out on the shared shell, Requirement: Spot cards, Requirement: Spot photo transition, Scenario: Location text joins what exists, Scenario: Sparse card shows no empty parts, Scenario: Spot photo carries over smoothly (+1 more)

### Community 203 - "(app)/+layout.svelte"
Cohesion: 0.21
Nodes (4): Route layout: (app) group holds the nav; /__mockups and /__test outside, { children }, { children }, { children }

### Community 204 - "list-states.component.test.ts"
Cohesion: 0.20
Nodes (3): ShoppingItem, AISLES, LABELS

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

### Community 207 - "with"
Cohesion: 0.22
Nodes (9): with, fetch-depth, if-no-files-found, name, node-version, path, persist-credentials, sparse-checkout (+1 more)

### Community 209 - "harness Specification"
Cohesion: 0.42
Nodes (7): harness delta spec (ADDED Requirements), harness Specification, E2E projects and isolation (harness), Harness declaration (harness), Package script (harness), Proof commands (harness), Test-only routes (harness)

### Community 210 - "Requirements"
Cohesion: 0.15
Nodes (12): eating-out Specification, Purpose, Requirement: Eating Out in the functional contract, Requirement: Spot cards, Requirement: Spot photo transition, Requirements, Scenario: Contract covers Eating Out, Scenario: Location text joins what exists (+4 more)

### Community 211 - "FeaturedStack.component.test.ts"
Cohesion: 0.36
Nodes (8): counter(), front(), next(), previous(), recipes(), region(), Screen, stack()

### Community 213 - "parseScore"
Cohesion: 0.25
Nodes (9): Scenario: Valid scores parse to hundredths, Requirement: Score input and display, Scenario: Invalid score keeps the other values, Scenario: Invalid scores are rejected, Scenario: Score field uses the decimal keyboard, Scenario: Score is stored without drift, Scenario: Scores display with two decimals and a dot, Scenario: Valid scores parse to hundredths (+1 more)

### Community 214 - "@playwright/test"
Cohesion: 0.15
Nodes (7): full, row(), rows(), toBuy(), rename(), row(), @playwright/test

### Community 215 - "spots"
Cohesion: 0.17
Nodes (13): rows(), spotCount(), spots(), Codebase touchpoints, Requirement: Spot storage, Scenario: Deleting a spot removes its photo and tag links, Scenario: Duplicate spot names are allowed, Scenario: Invalid spot rows are refused by the database (+5 more)

### Community 216 - "Requirement: Eating Out list"
Cohesion: 0.22
Nodes (9): Requirement: Eating Out list, Scenario: Default segment follows what exists, Scenario: Eating Out view survives reload and back, Scenario: Empty Eating Out invites the first spot, Scenario: Empty side shows a short line, Scenario: Phone page carries Add spot, Scenario: Spot search keeps its placeholder whole at every width, Scenario: Visited is the default segment (+1 more)

### Community 217 - "2026-12-10-ci-test-overhaul/design.md"
Cohesion: 0.22
Nodes (8): Context, Goals / Non-Goals, Migration Plan, Open Questions, Post-merge checklist, Proof-line assignment (S13), Risks / Trade-offs, S11 spike result

### Community 218 - "new/form/+page.svelte"
Cohesion: 0.33
Nodes (3): draft, tags, { data, form }

### Community 219 - "stage.svelte.ts"
Cohesion: 0.33
Nodes (4): photo, stage, useStage(), { data, form }

### Community 220 - "2026-12-10-ci-test-overhaul/proposal.md"
Cohesion: 0.22
Nodes (8): Appetite, Capabilities, Done criteria, Impact, New Capabilities, Non-Goals, What Changes, Why

### Community 221 - "Requirement: The tarball is smoke-tested before anything is published"
Cohesion: 0.22
Nodes (8): ADDED Requirements, RENAMED Requirements, Requirement: Gate and nightly pin the exact Node version, Requirement: The tarball is smoke-tested before anything is published, Scenario: A booting tarball passes the smoke, Scenario: A server that never comes up fails the smoke, Scenario: The database path is always explicit, Scenario: The Node pin is exact and shared

### Community 222 - "Requirement: Release workflow"
Cohesion: 0.22
Nodes (9): Requirement: Release workflow, Scenario: A failed smoke publishes nothing, Scenario: A matching tag on main passes, Scenario: A tag on a feature branch fails, Scenario: A tag that doesn't match the version fails, Scenario: First release bump fails while publish succeeds, Scenario: Release builds its own tarball, Scenario: Release jobs run on GitHub-hosted only (+1 more)

### Community 223 - "scaleIngredient"
Cohesion: 0.36
Nodes (7): printable(), scaleIngredient(), shownQuantity(), scale(), writtenUnit(), line(), splitAmount()

### Community 224 - "viewTransition"
Cohesion: 0.32
Nodes (8): U8: shell, navigation, design system and home, Requirement: Page transitions, Scenario: Area change uses a view transition, Scenario: Browser without View Transitions navigates instantly, Scenario: Navigation inside one area skips the page transition, Scenario: Page transition looks calm, Scenario: Reduced motion skips the page transition, viewTransition()

### Community 225 - "(app)/eating-out/+page.svelte"
Cohesion: 0.28
Nodes (7): toSpotSearch(), clear(), { data }, emptySide, navigate(), sides, total

### Community 226 - "workflows.test.ts"
Cohesion: 0.25
Nodes (4): picker(), files, gate(), read()

### Community 227 - "[id]/page.component.test.ts"
Cohesion: 0.40
Nodes (3): open(), recipePage(), Screen

### Community 228 - "Requirement: Spot ranks"
Cohesion: 0.40
Nodes (5): Requirement: Spot ranks, Scenario: Equal scores share a rank, Scenario: Other sorts show no rank, Scenario: Ranks recount within the filters, Scenario: Ranks show while sorted by score

### Community 229 - "2026-12-10-ci-test-overhaul/flow.yaml"
Cohesion: 0.25
Nodes (7): base, gate0, gate1, gate2, learnings, track, triage

### Community 230 - "Requirement: Eating Out list"
Cohesion: 0.25
Nodes (8): Requirement: Eating Out list, Scenario: Default segment follows what exists, Scenario: Eating Out view survives reload and back, Scenario: Empty Eating Out invites the first spot, Scenario: Empty side shows a short line, Scenario: Phone page carries Add spot, Scenario: Visited is the default segment, Scenario: Want to go opens when nothing is visited

### Community 231 - "MarkVisited.svelte"
Cohesion: 0.25
Nodes (5): error, { open, name, onclose }, score, submitting, {
		value = $bindable(),
		error = '',
		id = 'f-score',
		oninput
	}

### Community 232 - "coverage-diff.mjs"
Cohesion: 0.50
Nodes (4): after, before, covered(), repoPath()

### Community 233 - "pad"
Cohesion: 0.29
Nodes (8): pad(), photo(), recipe(), spot(), worstList, worstRecipes, worstSpots, worstWeek

### Community 234 - "Rues Cooking Hub"
Cohesion: 0.29
Nodes (6): Design fingerprint, Harness, Learnings, Rues Cooking Hub, Specs, Tickets

### Community 236 - "markdown-it (Markdown, raw HTML disabled)"
Cohesion: 0.67
Nodes (3): markdown-it (Markdown, raw HTML disabled), @types/markdown-it@^14.2.0, @types/markdown-it

### Community 237 - "publish"
Cohesion: 0.29
Nodes (7): publish, attestations, id-token, name, needs, permissions, runs-on

### Community 239 - "ADDED Requirements"
Cohesion: 0.29
Nodes (7): ADDED Requirements, Requirement: Eating Out in the functional contract, Requirement: Eating Out on the shared shell, Scenario: Contract covers Eating Out, Scenario: Product names five areas, Scenario: Spot pages keep their behaviour, Scenario: Spot pages render on the fingerprint

### Community 240 - "Requirement: List states and one-handed use"
Cohesion: 0.29
Nodes (6): MODIFIED Requirements, Requirement: List states and one-handed use, Scenario: Eighty items in nine aisles stay usable, Scenario: Empty list shows Nothing to buy, Scenario: Only checked items, Scenario: Ticking off one-handed feels right in the shop

### Community 241 - "vite.config.ts"
Cohesion: 0.33
Nodes (5): SvelteKit 3 with #lib imports and no svelte.config.js, @sveltejs/adapter-node@^6.0.0, @vitest/browser-playwright@^5.0.5, @sveltejs/adapter-node, @vitest/browser-playwright

### Community 243 - "Requirement: Score input and display"
Cohesion: 0.33
Nodes (6): Requirement: Score input and display, Scenario: Invalid score keeps the other values, Scenario: Invalid scores are rejected, Scenario: Score field uses the decimal keyboard, Scenario: Score is stored without drift, Scenario: Scores display with two decimals and a dot

### Community 244 - "Requirement: Spot cards"
Cohesion: 0.33
Nodes (6): Requirement: Spot cards, Scenario: Location text joins what exists, Scenario: Long spot names are clamped, Scenario: Sparse card shows no empty parts, Scenario: Spot grid fits narrow phones, Scenario: Visited card shows photo, name, tags, location, price and score

### Community 245 - "Requirement: Component tests"
Cohesion: 0.33
Nodes (6): Requirement: Component tests, Scenario: A component that imports app modules renders with mocks, Scenario: A Svelte transition completes in a component test, Scenario: Component test packages move with vitest, Scenario: Component tests run in Chromium in proof, Scenario: The component project stays under a minute

### Community 246 - "Requirement: Test tags and tiers"
Cohesion: 0.33
Nodes (6): Requirement: Test tags and tiers, Scenario: A size matrix without nightly fails the guard, Scenario: A test tagged smoke and nightly fails the guard, Scenario: Critical journeys are tagged smoke, Scenario: Long matrix tests are tagged nightly, Scenario: Throw-away tests are gone

### Community 247 - "Requirement: Tests at the lowest tier"
Cohesion: 0.33
Nodes (6): Requirement: Tests at the lowest tier, Scenario: A replaced e2e file is deleted only after its replacement covers it, Scenario: Core pages do not scroll sideways, Scenario: Core pages have no serious accessibility violations, Scenario: Every scenario of the change names a passing test, Scenario: Journeys stay end to end

### Community 248 - "Requirement: Tag manager states"
Cohesion: 0.33
Nodes (5): MODIFIED Requirements, Requirement: Tag manager states, Scenario: Long tag names stay reachable in the manager, Scenario: Merge reports both names, Scenario: No tags shows the empty state

### Community 249 - "ci-overhaul/proposal.md"
Cohesion: 0.33
Nodes (5): Appetite, Done criteria, Non-Goals, What Changes, Why

### Community 250 - "select/Select.svelte"
Cohesion: 0.33
Nodes (5): describedby, {
		label,
		value = $bindable(''),
		options = [],
		placeholder,
		hint,
		error,
		hideLabel = false,
		id = uid,
		children,
		...rest
	}, Option, Props, uid

### Community 251 - "build"
Cohesion: 0.40
Nodes (5): name, needs, permissions, runs-on, build

### Community 252 - "smoke"
Cohesion: 0.40
Nodes (5): smoke, name, needs, permissions, runs-on

### Community 253 - "0003_food_spots.sql"
Cohesion: 0.70
Nodes (4): spot_tag_links, spot_tags, spots, spots_status

### Community 254 - "Ledger U5: recipe form and import"
Cohesion: 0.40
Nodes (4): Baseline (task 5.1), Coverage, Ledger U5: recipe form and import, Scenarios

### Community 255 - "Ledger U6: plan and shopping list"
Cohesion: 0.40
Nodes (4): Baseline, Ledger U6: plan and shopping list, Scenarios, Verdict per test

### Community 256 - "Requirement: E2E failure diagnosis"
Cohesion: 0.40
Nodes (5): Requirement: E2E failure diagnosis, Scenario: A test red twice stays red, Scenario: A test that passes on retry is flaky, not red, Scenario: CI retries a failing e2e test once, Scenario: Local e2e runs do not retry

### Community 257 - "MODIFIED Requirements"
Cohesion: 0.50
Nodes (3): MODIFIED Requirements, Requirement: Live parse preview, Scenario: Parse preview updates while typing

### Community 258 - "MODIFIED Requirements"
Cohesion: 0.50
Nodes (3): MODIFIED Requirements, Requirement: Import states on every width, Scenario: Long link and title stay usable in the import

### Community 259 - "Requirement: Release runbook"
Cohesion: 0.50
Nodes (4): Requirement: Release runbook, Scenario: Runbook lists the outward steps, Scenario: Runbook names the new check, Scenario: The runbook describes the new release path

### Community 262 - "closeMenu"
Cohesion: 0.67
Nodes (3): closeMenu(), outside(), pick()

## Ambiguous Edges - Review These
- `app.html document shell` → `Wait for html[data-hydrated] before interacting`  [AMBIGUOUS]
  src/app.html · relation: conceptually_related_to

## Knowledge Gaps
- **45 isolated node(s):** `$app/tsconfig`, `Feature references (Crouton, Recime, NYT Cooking, Julienne, Centr)`, `Motion references (card → detail, check-off fill-strike-move, drag ghost)`, `Visual references (Daylight, Crouton glass tab bar, Apple News hero, pillowtalk bento)`, `User flows (import, browse, plan, shop, home)` (+40 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2691 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `package.json`, `copy.ts`, `import.ts`, `RecipeCard.svelte`, `recipes/save.ts`, `types.ts`, `RecipePicker.svelte`, `getDb`, `ref_types`, `motion.test.ts`, `plan.ts`, `(app)/recipes/+page.svelte`, `component.ts`, `server/spots.ts`, `SpotCard.svelte`, `e2e-tags.test.ts`, `recipes/wake-lock.test.ts`, `lib/shell/PhoneBar.svelte`, `e2e/fixtures.ts`, `devDependencies`, `SpotForm.component.test.ts`, `shopping.ts`, `list-states.component.test.ts`, `FeaturedStack.component.test.ts`, `#lib`, `new/form/+page.svelte`, `scaleIngredient`, `draft.ts`, `workflows.test.ts`, `[id]/page.component.test.ts`, `vite.config.ts`, `spots/query.test.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `$app/tsconfig`, `Feature references (Crouton, Recime, NYT Cooking, Julienne, Centr)`, `Motion references (card → detail, check-off fill-strike-move, drag ghost)` to the rest of the system?**
  _45 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Requirement: Featured stack` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `svelte` to `package.json`, `(app)/+page.svelte`, `recipes/new/+page.svelte`, `(app)/list/+page.svelte`, `FeaturedStack.svelte`, `recipes/RecipeForm.svelte`, `(app)/plan/+page.svelte`, `types.ts`, `RecipePicker.svelte`, `shell/Button.svelte`, `recipes/AddToPlan.svelte`, `Frame.svelte`, `wire/list/states/+page.svelte`, `ImageField.svelte`, `ui/Icon.svelte`, `(app)/recipes/+page.svelte`, `MenuButton.svelte`, `sheet/Sheet.svelte`, `component.ts`, `eating-out/[id]/+page.svelte`, `plan/MoveTo.svelte`, `overlays/AddFromPlan.svelte`, `wire/plan/data.ts`, `hifi/overlays/Icon.svelte`, `SpotFilters.svelte`, `devDependencies`, `button/Button.svelte`, `SpotForm.svelte`, `wire/overlays/+page.svelte`, `recipes/[id]/+page.svelte`, `hifi/plan/data.ts`, `(app)/+layout.svelte`, `menu/Menu.svelte`, `#lib`, `motion.ts`, `SectionsEditor.svelte`, `reducedMotion`, `select/Select.svelte`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `schema.org Recipe JSON-LD` be split into smaller, more focused modules?**
  _Cohesion score 0.056025369978858354 - nodes in this community are weakly interconnected._
- **Why does `reducedMotion()` connect `reducedMotion` to `button/Button.svelte`, `viewTransition`, `ImageField.svelte`, `Design: build-cooking-hub`, `ui/Icon.svelte`, `recipes/[id]/+page.svelte`, `sheet/Sheet.svelte`, `(app)/+page.svelte`, `recipes/new/+page.svelte`, `(app)/list/+page.svelte`, `eating-out/[id]/+page.svelte`, `(app)/plan/+page.svelte`, `plan/MoveTo.svelte`, `types.ts`, `motion.test.ts`, `motion.ts`, `recipes/AddToPlan.svelte`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `app.html document shell` and `Wait for html[data-hydrated] before interacting`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._