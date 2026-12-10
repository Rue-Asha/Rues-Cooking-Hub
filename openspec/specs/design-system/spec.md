# design-system Specification

## Purpose
TBD - created by archiving change build-cooking-hub. Update Purpose after archive.
## Requirements
### Requirement: Self-hosted fonts
The app SHALL use the fingerprint's fonts (Gilda Display for display, DM Sans for UI, the fingerprint mono for code), stored as woff2 under `static/fonts/fingerprint/` with their licence files, declared by the vendored `fonts.css` and preloaded in `app.html`. No page SHALL request a resource from another origin.

**Reason**: Scenarios dropped from this requirement: "Pages load no external resources" (screenshot-phase check of the redesign mockups; app pages stay covered by "App pages load nothing from other origins" (Vendored fingerprint)).

#### Scenario: Display and text fonts load from the app
- **WHEN** `/` has finished loading
- **THEN** `document.fonts` reports Gilda Display and DM Sans as loaded from `/fonts/fingerprint/`
- **proof:** e2e

### Requirement: Motion module
`src/lib/motion.ts` SHALL export `reducedMotion()` and the shared motion primitives (design.md → Contracts). Movement, entrances and exits SHALL animate only `transform` and `opacity`. One exception is allowed: colour, background, border-colour and box-shadow transitions on interactive state changes (hover, focus, pressed, selected, checked). Nothing animates height, margin, padding or min-height: a row added to the recipe form's sections editor settles in like any created row, a removed one fades, and its siblings glide (FLIP). The vendored fingerprint motion under `src/lib/styles/fingerprint/` (the pill glide on `clip-path`, the card settle, the scrolled top bar) is governed by the Design-System and not checked here. A keyframe animation never animates colour or shadow. Under `prefers-reduced-motion: reduce` every primitive SHALL be instant or a plain fade.

What the user makes happen moves short and eases out, on the fingerprint durations and curves (Rue, gate 7): a row the user creates (a list item, a plan entry) settles in from a few pixels above (opacity, translate and scale 0.98 → 1, 260 ms, `--ease-out`); a removed row fades in 160 ms and the rows that stay glide to their place (FLIP, 260 ms, `--ease-in-out`), measured on the page, so a row that kept its place does not glide when the browser clamps the scroll; a checked list item fills its box and then flies to Checked in 260 ms on `--ease-out`, whatever the distance. Menus and popovers (the recipe and spot ··· menus, plan entry options, the category menu from 768 px) open out of their trigger with a fade and a scale from 0.97 in 160 ms and close in 120 ms; dialogs and sheets open softly — a bottom sheet below 768 px slides up from its edge in 260 ms, a centred card rises a few pixels and grows from 0.97 in 160 ms — and close faster than they open. Under `prefers-reduced-motion: reduce` menus, popovers, dialogs and sheets open and close instantly. Focus moves, traps and returns exactly as without motion.

**Reason**: Scenarios dropped from this requirement: "Clearing checked items at the page end moves no row to buy" (frame-by-frame geometry and motion check of a scroll-clamp case (S10)); "Menus and dialogs open softly" (animation durations (motion, S10)); "Reduced motion opens menus and dialogs instantly" (running animations (motion, S10); the primitives' instant branch stays in MO › Reduced motion makes transitions instant); "A new list item settles in" (animation duration (motion, S10)).

#### Scenario: Press states show on an iPhone
- **WHEN** Rue presses and holds a button or a card on a real iPhone in Safari
- **THEN** its press state (`:active` scale) shows while the finger is down; the document listens for `touchstart` with a passive listener (`Shell.svelte`), which is what makes iOS Safari apply `:active`, and scrolling stays smooth
- **proof:** manual (real iPhone: Playwright's WebKit does not reproduce iOS Safari's `:active` rule)

#### Scenario: Reduced motion makes transitions instant
- **WHEN** `reducedMotion()` is true and a motion primitive is asked for its transition
- **THEN** its duration is 0 or it only changes opacity
- **proof:** unit

#### Scenario: Motion animates only transform and opacity
- **WHEN** the CSS of every motion primitive is generated at t = 0.5
- **THEN** it sets no property other than `transform` and `opacity`, and no transition, keyframe or Svelte transition in `src/` outside the vendored fingerprint and the exceptions above animates anything else
- **proof:** unit

### Requirement: Vendored fingerprint
The app SHALL carry Design-System fingerprint 2.0.0 (the single bump of checkpoint A) as vendored by `scripts/sync.sh`: `src/lib/styles/fingerprint/`, `scripts/fingerprint/`, `static/fonts/fingerprint/`, `DESIGN.md`, `DESIGN.json`, `DESIGN-reference.md` and `fingerprint.lock`, never edited here. Every app page SHALL load the fingerprint CSS, set `data-accent` on `<html>` (rosemary, fingerprint 2.0.0) and style with fingerprint roles only, as `check-slop` enforces.

#### Scenario: Vendored files match the lock
- **WHEN** `node scripts/fingerprint/check-drift.mjs` runs
- **THEN** it exits 0 and `fingerprint.lock` names the synced version
- **proof:** unit

#### Scenario: App renders with the accent
- **WHEN** `/`, `/recipes` and `/eating-out` are opened
- **THEN** `<html>` carries `data-accent="rosemary"` (checkpoint A, fingerprint 2.0.0) and the computed `--accent` equals that accent's value from the vendored `tokens.css`
- **proof:** e2e

#### Scenario: App pages load nothing from other origins
- **WHEN** every contract page route is opened with seeded data
- **THEN** every request the page makes goes to the app's own origin
- **proof:** e2e

### Requirement: Redesign mockups
Gate 4 wireframes and gate 5 hi-fi SHALL exist as pages under `/__mockups/redesign/` (`wire/<screen>/`, `hifi/<screen>/`; 404 unless `COOKING_HUB_TEST=1`), loading only the fingerprint CSS, with a normal and a worst-case data set (`?data=worst`). Mockup photos SHALL stay local with their credits in `static/mockups/CREDITS.txt`. No build unit (gate 6) SHALL start before Rue signed off gate 5 and checkpoint A has re-synced the fingerprint.

**Reason**: Scenarios dropped from this requirement: "Every mockup screen is shot at three widths" (screenshot check of a finished design phase); "Worst-case data switches the fixtures" (fixture check of a finished design phase).

#### Scenario: Redesign mockups are hidden without the test flag
- **WHEN** `/__mockups/redesign/` and one `wire/` page are requested without `COOKING_HUB_TEST=1`
- **THEN** both answer 404
- **proof:** unit

#### Scenario: Every mockup photo is credited
- **WHEN** the files in `static/mockups/` are listed
- **THEN** each image has a line in `CREDITS.txt` with source URL, author and licence
- **proof:** unit

#### Scenario: Rue signs off wireframes and hi-fi
- **WHEN** the gate 4 wireframes and then the gate 5 hi-fi with the master icon are presented
- **THEN** Rue signs each off, recorded with date and picks in design.md → Gate log
- **proof:** manual (human gate)

### Requirement: App icon
The app SHALL ship the master icon designed at gate 5 (Design-System `icons/Rues-Cooking-Hub/icon.svg`, from the app's main jobs, in the family sheet) as the built icon set in `static/`, with link tags and `theme-color` in `app.html` and a `static/manifest.webmanifest` that references only existing icon files. There SHALL be no service worker.

#### Scenario: Icon files are served
- **WHEN** every icon path in `src/app.html` and in `static/manifest.webmanifest` is read against `static/`
- **THEN** each names an existing file that is an image (svg markup, or the png or ico signature)
- **proof:** unit

#### Scenario: Head carries the icon links
- **WHEN** `src/app.html` is read
- **THEN** its head holds the icon, apple-touch-icon and manifest links and a `theme-color` meta
- **proof:** unit

#### Scenario: Icon reads at small sizes
- **WHEN** the icon sheet at 16, 32, 180 and 512 px is shown next to the sibling apps' icons
- **THEN** Rue and the fresh-context reviewer read it as Cooking Hub and as part of the family
- **proof:** manual (visual judgement at gate 5)

### Requirement: Contract states and English copy
Every route SHALL render the required states its contract section lists (empty, loading, error, single, many, overlong as applicable), every user-facing string SHALL be English and come from the contract copy list (new strings fixed at gate 5 are added to the list and to `src/lib/copy.ts` in the wave that ships them), and only the allow-listed `data-*` attributes SHALL carry behaviour.

#### Scenario: Contract strings stay
- **WHEN** `src/lib/copy.ts` is compared with the contract copy list
- **THEN** every key's string appears verbatim in the copy list
- **proof:** unit

#### Scenario: New strings are in the contract
- **WHEN** the strings added at gate 5 are read: the `COPY.contextAdd` labels "Add to your kitchen", "Add recipe", "Add to plan", "Add an item" and "Add spot", the Home choice sheet labels "Recipe", "Plan entry" and "List item" with their hints, "Show all N tags", "Show fewer tags", "Search spots" and the tag empty state "No tags yet" / "Tags are added while you edit a recipe."
- **THEN** each appears in the contract copy list
- **proof:** unit

### Requirement: Shared dialogs, menus and status notices
Every dialog and menu (G4: Add to plan, the plan Add dialog, entry options, Move to…, Copy week, Add from plan, Delete recipe, Delete tag, the category menu, Discard changes?, Mark visited, Delete spot, the Home choice sheet) SHALL be built on the copied-in fingerprint primitives with fingerprint roles only, open as a centred card from 768 px and as a bottom sheet below (gate 4), give delete confirmations a secondary pill (never the screen's dark primary pill), and keep the contract's behaviour: modal, focus moves in on open and back to the trigger on close, Escape, the "Close" control and an outside click close it (the discard dialog is an alert dialog and Escape keeps editing). Status notices (G5: list "Added N items from the plan", tags "Merged … into …", Add to plan "Added to …", import and image notices) SHALL share one style and be announced without taking focus. A menu or popover anchored to a trigger (plan entry options, the recipe and spot ··· menus, the category menu from 768 px) SHALL never reach under the phone bar: its bottom limit is the bar's top edge (the bar already sits above the safe-area inset) less 12 px, and the viewport's bottom edge less 12 px where no bar shows; when there is no room below the trigger it SHALL open above it (verify round 3).

**Reason**: Scenarios dropped from this requirement: "Menus open clear of the phone bar" (pixel geometry of a menu against the bar (S10); the delete through the menu stays proven by the meal-plan scenario "Phone plan works without drag"); "Dialogs are bottom sheets on the phone and cards from 768 px" (bounding box at the edge (geometry, S10, D7)). Left in the text with no scenario: the bottom sheet below 768 px and a menu staying above the phone bar; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Every dialog traps focus and returns it
- **WHEN** each G4 dialog is opened from its trigger (one test per dialog), Tab is pressed through it twelve times, and it is closed with Escape
- **THEN** focus never leaves the dialog while open and returns to the trigger after closing
- **proof:** e2e

#### Scenario: Close control and outside click close every dialog
- **WHEN** each G4 dialog except Discard changes? is opened and closed once with its "Close" control and once with a click outside it
- **THEN** each time the dialog is gone and nothing was saved
- **proof:** e2e

#### Scenario: Status notices are announced without taking focus
- **WHEN** "Add from plan" adds items on `/list` and a tag is merged on `/recipes/tags`
- **THEN** each outcome text appears inside an element with `role="status"` and focus stays where it was
- **proof:** e2e

### Requirement: Accessibility floor
Every route and dialog SHALL meet WCAG 2.2 AA: no horizontal page scroll from 320 to 1920 px, pointer targets at least 24×24 px everywhere and at least 44×44 px for phone controls, visible focus never hidden by the navigation or a dialog, every drag with a Move to… alternative, and reduced motion removing non-essential movement.

**Reason**: Scenarios dropped from this requirement: "Controls meet the target sizes" (element sizes (geometry, D7); the axe scan in `layout-smoke` checks target size by its own rules only where it is on); "Focus is visible and not obscured" (computed ring styles and hit tests over a Tab walk of every page (CSS, geometry, D7)); "Reduced motion removes movement" (per-frame transform and box sampling (motion, D7)). Left in the text with no scenario: visible focus, 44×44 px phone controls and reduced motion removing movement; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: No horizontal page scroll from 320 to 1920
- **WHEN** Home, `/recipes`, a recipe page, `/recipes/new/form`, `/recipes/tags`, `/plan`, `/list` and `/eating-out` are opened with the worst-case seed at 320, 375, 768, 1024, 1280 and 1920 px wide
- **THEN** on each the document's `scrollWidth` is at most its `clientWidth`
- **proof:** e2e

#### Scenario: WCAG 2.2 AA review passes
- **WHEN** the a11y reviewer checks every route and dialog at gate 7
- **THEN** no AA failure remains open
- **proof:** manual (review at gate 7)

### Requirement: No old styling
After the build the old style system SHALL be gone: `src/lib/styles/tokens.css`, `tokens.ts`, `global.css`, their tests, the old `static/fonts/*` outside `fingerprint/`, the old `/__mockups/<screen>` pages and `src/lib/mockups/*`, and the old atoms in `src/lib/ui/` no code imports; `proof` SHALL run `check-slop` with no baseline.

#### Scenario: Old style files are gone
- **WHEN** the repo is listed after the cleanup
- **THEN** none of `src/lib/styles/tokens.css`, `src/lib/styles/tokens.ts`, `src/lib/styles/global.css`, `static/fonts/fraunces-latin-opsz-normal.woff2`, `src/routes/__mockups/home/` exists
- **proof:** unit

#### Scenario: Proof runs check-slop without a baseline
- **WHEN** `package.json` is read
- **THEN** `proof` calls `scripts/fingerprint/check-slop.mjs` and `scripts/fingerprint/check-drift.mjs` directly and no `scripts/slop-baseline.*` file exists
- **proof:** unit

