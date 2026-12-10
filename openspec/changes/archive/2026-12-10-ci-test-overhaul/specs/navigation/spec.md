## MODIFIED Requirements

### Requirement: Page transitions
Navigation between areas SHALL animate through `document.startViewTransition` when the browser supports it and
reduced motion is not requested; otherwise it SHALL navigate instantly without error.

#### Scenario: Area change uses a view transition
- **WHEN** a navigation between areas is handled by `viewTransition` with `document.startViewTransition` available and reduced motion off
- **THEN** `document.startViewTransition` is called once, the layout's `onNavigate` calls `viewTransition` for a change of area, and the transition's update stays open until `navigation.complete` resolves
- **proof:** unit ("viewTransition starts a transition only when supported and motion is allowed", "the view transition holds its update open until the navigation is complete"); component ("Scenario: Area change uses a view transition", "a recipe or spot page inside its own area still gets the transition")

#### Scenario: Navigation inside one area skips the page transition
- **WHEN** the layout handles a navigation between two pages of the same area, neither of them a recipe or spot page
- **THEN** `viewTransition` is not called and the handler returns nothing
- **proof:** component ("Scenario: Navigation inside one area skips the page transition")

#### Scenario: Browser without View Transitions navigates instantly
- **WHEN** `document.startViewTransition` is undefined and the user goes from Home to Plan
- **THEN** the Plan page is shown and no page error is logged
- **proof:** e2e

#### Scenario: Reduced motion skips the page transition
- **WHEN** reduced motion is on and `viewTransition` handles a navigation
- **THEN** `document.startViewTransition` is not called and the navigation goes on without waiting
- **proof:** unit ("viewTransition starts a transition only when supported and motion is allowed")

#### Scenario: Page transition looks calm
- **WHEN** Rue moves between the four areas in the running app
- **THEN** the transition reads as one smooth movement, not a flash
- **proof:** manual (visual judgement by Rue)

### Requirement: Main navigation
The app SHALL expose exactly one navigation named "Main" at a time at every viewport width, with the five areas Home (`/`), Recipes (`/recipes`), Plan (`/plan`), List (`/list`) and Eating Out (`/eating-out`, last). The current area SHALL carry `aria-current="page"`, also on every page below it (`/recipes/12`, `/recipes/new/form`, `/recipes/tags` mark Recipes; `/eating-out/3/edit` marks Eating Out). From the posture switch (1024 px, kept at gate 4) the navigation SHALL be the desktop top bar, below it the phone bar, tablets included; exactly one of the two SHALL be shown. After the page is scrolled more than 48 px the navigation SHALL carry `data-compact` and lose it within 48 px of the top. Its presentation follows the signed-off hi-fi (gate 5 with checkpoint A, fingerprint 2.0.0): on the phone the pill group SHALL be the opaque card surface in every state, never glass, so scrolling changes nothing there; on the desktop from 1024 to 1099 px the top bar scrolls away with the page, and from 1100 px it becomes a sticky, solid compact capsule (brand mark, area links, actions) once the top of the frame is out of view. Link names SHALL stay available in every state and under reduced motion the change SHALL be instant. Content and focused elements SHALL never sit under the navigation.

**Reason**: Scenarios dropped from this requirement: "Only the sticky top bar sits out the page fade" (computed `view-transition-name` per width (CSS, S10)); "Scrolled navigation keeps an opaque card" (computed colours, bar boxes and running animations (CSS, geometry, motion, S10); `data-compact` itself stays in "Navigation reports the scrolled state"); "Content never sits under the navigation" (bounding boxes against the bar (geometry, S10)); "Focused control is not hidden by the navigation" (bounding boxes against the bar (geometry, S10)). Left in the text with no scenario: the opaque card on the phone, the sticky capsule from 1100 px and "nothing under the navigation"; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Active area is derived for sub-routes
- **WHEN** the active area is derived for `/`, `/recipes/12`, `/recipes/new/form`, `/recipes/tags`, `/plan`, `/list` and `/eating-out/3/edit`
- **THEN** it is home, recipes, recipes, recipes, plan, list and eating-out
- **proof:** unit

#### Scenario: One Main navigation at every width
- **WHEN** `/plan` is opened at 320×640, 390×844, 768×1024, 844×390, 1024×768 and 1280×800
- **THEN** each time exactly one navigation named "Main" is exposed, it marks only Plan with `aria-current="page"`, and only one of the top bar and the phone bar is visible
- **proof:** e2e

#### Scenario: Navigation reports the scrolled state
- **WHEN** a long page is scrolled 200 px down and back to the top at 390×844 and at 1280×800
- **THEN** the Main navigation carries `data-compact` after the first scroll and not after the second, and its links keep their names in both states
- **proof:** e2e

### Requirement: Desktop top bar
In the desktop posture the top bar SHALL keep today's structure: the brand "Rues Cooking Hub" (link to `/`), the five area links with Eating Out last, and the area's search and add actions ("Search recipes" → `/recipes` and "Add recipe" → `/recipes/new`, or the spot actions on Eating Out pages, see Area-aware header actions), styled with fingerprint roles only. From 1024 px to 1280 px and wider every item SHALL sit on one line without overlapping and the page SHALL not scroll horizontally, with either action set.

**Reason**: Scenarios dropped from this requirement: "Top bar fits from 1024 to 1280 px" (box positions at three widths (geometry, S10); the overflow smoke and the nightly width matrix still see sideways scroll). Left in the text with no scenario: every item on one line from 1024 px; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Top bar shows brand, five areas and the recipe actions
- **WHEN** `/list` is opened at 1280×800
- **THEN** the top bar holds a link "Rues Cooking Hub" to `/`, the links Home, Recipes, Plan, List and Eating Out in that order, "Search recipes" to `/recipes` and "Add recipe" to `/recipes/new`, and no phone bar is visible
- **proof:** e2e

#### Scenario: Top bar looks like the signed-off hi-fi
- **WHEN** Rue opens the running app at 1024 and 1280 px wide
- **THEN** the top bar matches the gate-5 hi-fi of G1
- **proof:** manual (visual judgement by Rue at gate 7)

### Requirement: Phone bar
In the phone posture the navigation SHALL be a bar at the bottom with the five areas as pills, labelled Home, Recipes, Plan, List and Spots, plus a separate round "+" button outside the pill group. The current area's pill SHALL be marked (visibly and with `aria-current="page"`). The bar SHALL respect the safe-area insets, fit at 320 px with pills that are icon-only below 360 px (the label stays as the accessible name) and labelled from 360 px (checkpoint A, 2026-11-16; fingerprint 2.0.0 dock), and every pill and the "+" at least 44×44 px, and never cover content (tablet and landscape phone included). While a text field (input, textarea, contenteditable) has focus the bar SHALL be hidden and `inert`, and SHALL come back when focus leaves the field.

**Reason**: Scenarios dropped from this requirement: "Phone bar fits at 320 px" (box sizes and overlaps at 320 px (geometry, S10)). Left in the text with no scenario: icon-only pills below 360 px and 44×44 px targets; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Phone bar shows five pills and the round add button
- **WHEN** `/recipes` is opened at 390×844
- **THEN** the phone bar holds links Home, Recipes, Plan, List and Spots in that order and, outside their group, one round button whose accessible name is "Add recipe" (the Recipes label of `COPY.contextAdd`, gate 5), and no top bar is visible
- **proof:** e2e

#### Scenario: Current area pill is marked on the phone
- **WHEN** `/recipes/12` and then `/eating-out` are opened at 390×844
- **THEN** first only the Recipes pill and then only the Spots pill carries `aria-current="page"`
- **proof:** e2e

#### Scenario: Phone bar hides while a text field has focus
- **WHEN** at 390×844 the "Add an item" field on `/list` is focused, and then focus leaves it
- **THEN** while the field has focus the phone bar is not visible and carries `inert` (its links are not in the accessibility tree); after blur it is visible and interactive again
- **proof:** e2e

#### Scenario: Phone bar respects the safe areas
- **WHEN** Rue opens the app on a phone with a home indicator, in portrait and landscape
- **THEN** the bar sits above the home indicator and clear of the notch, and no content hides under it
- **proof:** manual (real hardware: Playwright cannot emulate safe-area insets)
