## MODIFIED Requirements

### Requirement: Top spots
`/` SHALL show a "Top spots" section after "Recently added" with the up to three highest-scored Visited spots (score descending, equal scores by name) as spot cards with their score and no rank, and an "All spots" link to `/eating-out`; it SHALL be hidden when no spot is Visited. The section SHALL lay out in two columns on phone and three columns on desktop (Rue, 2026-11-16, as in the hi-fi; not one row of four).

**Reason**: Scenarios dropped from this requirement: "Top spots lay out in two columns on phone and three on desktop" (column counts from boxes (CSS grid, S10)). Left in the text with no scenario: two columns on the phone and three on desktop; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Top spots query returns the four best visited spots
- **WHEN** six Visited spots with scores 9.50, 8.75 "Zeta", 8.75 "beta", 8.10, 7.00, 6.00 and one Want to go spot exist
- **THEN** `topSpots(4)` returns 9.50, "beta", "Zeta", 8.10 in that order, without the Want to go spot
- **proof:** unit

#### Scenario: Home shows Top spots after Recently added
- **WHEN** `/` is opened with two recipes and five Visited spots
- **THEN** a "Top spots" section follows the "Recently added" section, shows three spot cards in score order each with its score and no rank, and has an "All spots" link to `/eating-out`
- **proof:** e2e

#### Scenario: Fewer than three visited spots shows what exists
- **WHEN** `/` is opened with two Visited spots and one Want to go spot
- **THEN** "Top spots" shows exactly the two Visited spots
- **proof:** e2e

#### Scenario: No visited spot hides Top spots
- **WHEN** `/` is opened with only Want to go spots
- **THEN** there is no "Top spots" heading and no spot card on the page
- **proof:** e2e

### Requirement: Today dashboard states
`/` SHALL stay the today dashboard, its sections in this order (gate 4): today's recipe as the hero, "This week", the list preview, "Favourite", "Recently added", "Top spots". It shows today's weekday and date, the greeting "What's cooking, Rue?" with the summary sentence, today's recipe, "This week", the shopping list preview with the first three open items, "Favourite" and "Recently added" (up to four), with the behaviour of the existing Home requirements (the "Top spots" row included and kept, Rue at Gate 1), styled with fingerprint roles only. Each state SHALL stay readable without horizontal page scroll down to 320 px: nothing planned today, nothing planned this week, an empty list, no favourite, no recipes at all (welcome with "Add your first recipe"), and overlong titles.

**Reason**: Scenarios dropped from this requirement: "Long titles stay inside the dashboard" (bounding boxes and `scrollWidth` at three widths (geometry, S10); sideways scroll is `layout-smoke` and the width matrix). Left in the text with no scenario: "readable without horizontal page scroll down to 320 px"; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Home shows the today dashboard
- **WHEN** a seeded archive with today's Dinner planned, five open list items, a favourite and six recipes is opened at `/`
- **THEN** the greeting heading "What's cooking, Rue?", the summary sentence, today's recipe labelled "Tonight · Dinner", "This week" with seven days, the first three open items, the favourite recipe and four recipes under "Recently added" are shown, the sections in that order in reading order
- **proof:** e2e

#### Scenario: Nothing planned this week
- **WHEN** recipes exist but the current week has no entries
- **THEN** the newest recipe takes today's place with "Plan your day", all seven days read "Nothing planned", and the summary sentence reads "0 meals planned this week, N things to buy."
- **proof:** component

#### Scenario: Empty list and no favourite on Home
- **WHEN** recipes exist, the list is empty and no recipe is a favourite
- **THEN** the list preview says "List is empty" and the Favourite section says "Tap the heart on a recipe to keep it here" and links to `/recipes`
- **proof:** component

#### Scenario: No recipes shows the welcome state
- **WHEN** `/` is rendered with an empty archive
- **THEN** "Every recipe worth keeping, in one place" and "Add your first recipe" (→ `/recipes/new`) are shown, and there is no "Recently added" and no favourite recipe
- **proof:** component

#### Scenario: Top spots stay on the dashboard
- **WHEN** `/` is rendered with recipes and the four spots the load hands over
- **THEN** a "Top spots" section after "Recently added" shows the first three spots in the order given, each linking to its spot page, with an "All spots" link to `/eating-out`; the score order itself is the query's ("Top spots query returns the four best visited spots", seeded out of order)
- **proof:** component; unit (`spots.test.ts`)
