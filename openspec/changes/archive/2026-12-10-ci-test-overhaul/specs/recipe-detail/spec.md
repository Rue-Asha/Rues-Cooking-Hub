## MODIFIED Requirements

### Requirement: Hero motion
The recipe photo SHALL be the page's stage and SHALL not move while the page scrolls (no parallax; the hi-fi's motion is press scale, pill glide and the card settle on a full load only). Archive → recipe page and back SHALL use a shared-element view transition of the recipe photo (`view-transition-name: recipe-hero-<id>` on both the archive photo and the stage photo). Under reduced motion there SHALL be no shared element.

#### Scenario: Card and recipe page share the hero image
- **WHEN** an archive row is rendered, and a recipe page with a photo is rendered
- **THEN** the archive photo carries `view-transition-name: recipe-hero-<id>` (and `none` when the featured stack holds the photo), and the recipe page sets `--hero-name: recipe-hero-<id>` on the app frame, which names the stage photo; a recipe without a photo sets none
- **proof:** component ("Scenario: Card and recipe page share the hero image (the archive photo)", "Scenario: Card and recipe page share the hero image (the recipe page)", "a featured card carries its photo into the recipe page", "a recipe without a photo names no shared element", "Home carries each recipe hero name once, on the hero photo first", "a recipe in the stack and in the list carries its hero name once, on the card until the stack takes it")

#### Scenario: Reduced motion skips the shared element
- **WHEN** reduced motion is reported by `matchMedia` and a recipe page with a photo is rendered
- **THEN** the recipe page sets no `--hero-name`
- **proof:** component ("Scenario: Reduced motion skips the shared element (the recipe page)")

#### Scenario: Shared photo looks smooth
- **WHEN** Rue opens a recipe from the archive and goes back in the running app
- **THEN** the photo carries over between the archive and the stage
- **proof:** manual (visual judgement by Rue at gate 7)

### Requirement: Servings scaling on the recipe page
The recipe page SHALL offer a servings control labelled "Scale to servings" (group "Scale recipe"), starting at the recipe's servings, with "Scale down" and "Scale up" (one serving each) and, while the value differs from the recipe's servings, "Reset to N servings". Values SHALL be whole numbers of at least 1; anything else SHALL NOT be applied and SHALL show "Servings must be at least 1". Scaling SHALL be a view only: it multiplies each ingredient line's quantity by chosen servings divided by the recipe's servings, shows "for N" with the chosen servings and updates without reload, stores nothing, resets on reload, and does not change the "Add to plan" default. A scaled line SHALL read quantity (at most two decimals, trailing zeros dropped), unit, name and note; a range line SHALL keep both ends and scale both; a line without readable quantity SHALL stay unchanged; at the recipe's own servings every line SHALL show its original text. Steps, notes and times SHALL NOT be scaled.

#### Scenario: Scaling a line doubles its quantity
- **WHEN** the line "200 g flour" of a 2-serving recipe is scaled to 4 servings
- **THEN** it reads "400 g flour"
- **proof:** unit

#### Scenario: Scaling rounds to two decimals
- **WHEN** "1 cup milk" of a 3-serving recipe is scaled to 1 serving
- **THEN** it reads "0.33 cup milk"
- **proof:** unit

#### Scenario: Scaling a range scales both ends
- **WHEN** the line "2-3 cloves garlic" of a 2-serving recipe is scaled to 4 servings
- **THEN** it reads "4–6 cloves garlic"
- **proof:** unit

#### Scenario: Lines without quantity and the recipe's own servings stay unchanged
- **WHEN** "salt to taste" is scaled to 6 servings, and "200 g flour" is scaled to the recipe's own servings
- **THEN** both return their original text
- **proof:** unit

#### Scenario: Invalid scale target leaves the line unchanged
- **WHEN** "200 g flour" is scaled to 0 or a non-whole target
- **THEN** it returns its original text
- **proof:** unit

#### Scenario: Unprintable scaled amounts leave the line unchanged
- **WHEN** a line is scaled so its amount would round to 0 or print in exponent notation, or the recipe's servings are invalid
- **THEN** it returns its original text
- **proof:** unit

#### Scenario: Scale control updates the ingredients
- **WHEN** "Scale up" is pressed twice on a 2-serving recipe page with "200 g flour"
- **THEN** the ingredients heading reads "for 4", the line reads "400 g flour" and "Reset to 2 servings" is shown; rendering the page again (a reload) shows the original text and "for 2"
- **proof:** component

#### Scenario: Invalid scale value is rejected
- **WHEN** 0 is entered in "Scale to servings"
- **THEN** "Servings must be at least 1" is shown and the ingredients stay as before
- **proof:** component

### Requirement: Cook view on the phone
`/recipes/[id]` SHALL be a phone-first cook view showing the image (or the placeholder), tags, favourite toggle, title, times, servings with "Scale to servings", ingredients, method, notes and source, with "Add to plan", and "Edit" and "Delete recipe" in the "More recipe actions" menu (approved by Rue 2026-11-16, gate 7), with the behaviour of the existing recipe page requirements, styled with fingerprint roles only. The order (gate 4) SHALL be photo with title, the facts and servings bar with "Add to plan", then ingredients, then method and notes; on the phone the scale control and the ingredients SHALL be reachable without passing the method, and from 768 px ingredients and method SHALL sit side by side in two columns. Each state SHALL stay readable without horizontal page scroll down to 320 px: no image, no times, very long ingredient lines, scaled fractions and ranges; an unknown id SHALL answer 404 with a plain card "Recipe not found", "This recipe doesn't exist, or it was deleted." and a link "Back to recipes" to `/recipes` inside the app shell (gate 4; client markup only, the status stays 404).

**Reason**: Scenarios dropped from this requirement: "Long ingredient lines wrap in the cook view" (geometry only (item inside the column, `scrollWidth`), S10); "Ingredients and method side by side from 768 px" (geometry only (section tops within 8 px), S10). Left in the text with no scenario: ingredients and method side by side from 768 px and "readable without horizontal page scroll down to 320 px"; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Cook view shows every part on the phone
- **WHEN** a recipe with image, two tags, times, 4 servings, two ingredient sections, three steps, notes and a source is opened at 390×844
- **THEN** image, tags, favourite toggle, title, "Prep 10 min · Cook 20 min · 30 min total", "Scale to servings", the ingredients, "Method", "Notes", "Source" and "Add to plan" are present, the "More recipe actions" menu offers "Edit" and "Delete recipe", and the "Scale to servings" group comes before "Method" in reading order
- **proof:** e2e

#### Scenario: Scaled fractions and ranges read in the cook view
- **WHEN** a 2-serving recipe page with "1/2 tsp salt" and "2–3 cloves garlic" is scaled to 3 servings
- **THEN** the lines read "0.75 tsp salt" and "3–4.5 cloves garlic" and "for 3" is shown
- **proof:** component

#### Scenario: Recipe without image and times in the cook view
- **WHEN** a recipe without image and without times is opened
- **THEN** the placeholder "No photo yet" is shown, no times line exists, and the scale control and the ingredients are shown
- **proof:** e2e

#### Scenario: Unknown recipe shows Recipe not found
- **WHEN** `/recipes/999999` is opened at 390×844
- **THEN** the response status is 404, the Main navigation is present, and "Recipe not found" with a link "Back to recipes" to `/recipes` is shown
- **proof:** e2e

#### Scenario: Cooking from the phone reads well
- **WHEN** Rue cooks from a recipe on the phone in the kitchen
- **THEN** ingredients and steps are readable at arm's length and the scale control is easy to hit
- **proof:** manual (real hardware and kitchen use, Rue at gate 7)
