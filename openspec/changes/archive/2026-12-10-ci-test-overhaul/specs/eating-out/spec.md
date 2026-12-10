## MODIFIED Requirements

### Requirement: Score input and display
A score SHALL be entered as a decimal number from 1.00 to 10.00 with at most two decimals, accepting a dot or a comma
as decimal separator, SHALL be stored exactly as integer hundredths (8.75 → 875) and SHALL always be displayed with
two decimals and a dot ("9.00", "8.75"). Out-of-range, over-precise, non-numeric or (for a Visited spot) empty input
SHALL be rejected with an inline message while the form keeps its other values. The score field SHALL bring up the
decimal keyboard on phones (`inputmode="decimal"`).

#### Scenario: Valid scores parse to hundredths
- **WHEN** `parseScore` reads "8.75", "8,75", "10", "1", " 9.5 " and "10.00"
- **THEN** it returns 875, 875, 1000, 100, 950 and 1000
- **proof:** unit

#### Scenario: Invalid scores are rejected
- **WHEN** `parseScore` reads "0.99", "10.01", "8.755", "abc", "8.", ",5" and ""
- **THEN** each is rejected, "" as empty and the others as invalid
- **proof:** unit

#### Scenario: Scores display with two decimals and a dot
- **WHEN** `formatScore` formats 900, 875, 1000 and 810
- **THEN** it returns "9.00", "8.75", "10.00" and "8.10"
- **proof:** unit

#### Scenario: Score is stored without drift
- **WHEN** a Visited spot is saved from a form with score "8,75" and read back
- **THEN** its stored score column holds the integer 875 and the spot formats as "8.75"
- **proof:** unit

#### Scenario: Score field uses the decimal keyboard
- **WHEN** Visited is chosen in the add form
- **THEN** the score field is shown with `inputmode="decimal"`
- **proof:** component

#### Scenario: Invalid score keeps the other values
- **WHEN** the add form is saved with name "Café Müller", city "Berlin", status Visited and score "10.01"
- **THEN** "Enter a score from 1.00 to 10.00, at most two decimals" is shown at the score field, name and city are still filled, and no spot is stored
- **proof:** e2e

### Requirement: Add spot form
`/eating-out/new` SHALL show a form with name (required), a status segment "Want to go | Visited" (default Want to go),
a score field shown only while Visited is chosen, spot tags (TagInput suggesting spot tags only), city, neighbourhood,
address, website, price level (€ … €€€€, clearable), notes and photo (the recipe ImageField: upload, URL, remove), and
Save SHALL store the spot and open `/eating-out/<id>`. The server SHALL reject a blank name ("Name is required"), a
Visited spot without score ("Visited spots need a score") and a website that is not an http(s) URL ("Enter a valid web
address (http or https)") and store nothing. Photo errors SHALL be the recipe ones: "That file isn't an image",
"Images can be at most 15 MB" (checked in the browser before upload), and a photo URL that cannot be downloaded SHALL
save the spot without photo and show "Saved without image: the image couldn't be downloaded.". Leaving the form with
unsaved changes SHALL ask "Discard changes?" with "Keep editing" and "Discard".

#### Scenario: Spot created with all fields
- **WHEN** name, status Visited with score "9", tags Brunch and Coffee, city, neighbourhood, address, an https website, price €€, notes and an uploaded JPEG are entered and saved
- **THEN** the browser is at `/eating-out/<id>`, and that spot's edit page shows every value as entered, the score as "9.00" and the stored photo
- **proof:** e2e

#### Scenario: New spot defaults to Want to go
- **WHEN** the add form is shown
- **THEN** "Want to go" is the selected status and no score field is visible
- **proof:** component

#### Scenario: Score field appears only for Visited
- **WHEN** Visited is chosen and then Want to go again
- **THEN** the score field is visible after the first choice and hidden after the second
- **proof:** component

#### Scenario: Server rejects invalid spot input
- **WHEN** a spot is saved from a form with a blank name, with status Visited and no score, or with the website "example.com" or "ftp://example.com"
- **THEN** the result carries the field message for `name`, `score` or `website` and no spot is stored
- **proof:** unit

#### Scenario: Empty name blocks saving a spot
- **WHEN** the add form is saved with an empty name
- **THEN** "Name is required" is shown at the name field, the page stays on the form and no spot exists
- **proof:** e2e

#### Scenario: Visited without score is rejected in the form
- **WHEN** the add form is saved with a name, status Visited and an empty score
- **THEN** "Visited spots need a score" is shown at the score field and no spot exists
- **proof:** e2e

#### Scenario: Website must be http or https
- **WHEN** the add form is saved with a name and the website "example.com"
- **THEN** "Enter a valid web address (http or https)" is shown at the website field and no spot exists
- **proof:** e2e

#### Scenario: Price level can be cleared
- **WHEN** €€ is chosen and then the price is cleared
- **THEN** no price level is selected, the Clear button is gone, and the form posts an empty price
- **proof:** component

#### Scenario: Spot tag field suggests spot tags only
- **WHEN** the form is given the spot tag Brunch (the form shows what it is given; that the new and edit pages load spot tags and not recipe tags is the unit test "the new and edit spot pages load spot tags, not recipe tags"), and "s" and then "b" are typed into the spot tag field
- **THEN** no suggestion for "s" is a recipe tag (no Soup, Salad, Side, Snack) and "b" suggests Brunch but not Breakfast or Baking
- **proof:** component; unit (`eating-out/spot-tags.test.ts`)

#### Scenario: Spot photo errors match the recipe form
- **WHEN** a `.txt` file is chosen as photo and saved, then a 16 MB file is chosen, then a photo URL that answers 404 is saved
- **THEN** "That file isn't an image" is shown and nothing is saved; "Images can be at most 15 MB" is shown before any upload; the spot is saved without photo and "Saved without image: the image couldn't be downloaded." is shown
- **proof:** e2e

#### Scenario: Leaving the spot form with unsaved changes asks first
- **WHEN** a name is typed into the add form and the Plan nav item is clicked
- **THEN** "Discard changes?" appears; "Keep editing" stays on the form with the name kept, "Discard" opens Plan
- **proof:** e2e

#### Scenario: Leaving the untouched spot form does not ask
- **WHEN** the empty add form is opened and the Plan nav item is clicked
- **THEN** Plan opens without a dialog
- **proof:** e2e

### Requirement: Spot cards
A spot card SHALL show the photo at 5/4 (the ImagePlaceholder without one), the name (clamped to two lines), at most
two spot tags as small chips, "Neighbourhood, City" with whichever parts exist (no text and no stray comma when neither
exists), the price level as € signs when set, and on Visited cards a score badge ("8.75"); Want to go cards SHALL have
no badge. Each card SHALL link to `/eating-out/<id>`. Cards SHALL fit the grid at every width down to 320 px without
horizontal overflow.

**Reason**: Scenarios dropped from this requirement: "Long spot names are clamped" (line clamp height and page overflow (S10)); "Spot grid fits narrow phones" (grid fit, corners inside and 44 px targets at two widths (S10)). Left in the text with no scenario: the two-line name clamp and the grid fit down to 320 px; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Location text joins what exists
- **WHEN** `locationText` gets (Mitte, Berlin), (Mitte, none), (none, Berlin) and (none, none)
- **THEN** it returns "Mitte, Berlin", "Mitte", "Berlin" and nothing
- **proof:** unit

#### Scenario: Visited card shows photo, name, tags, location, price and score
- **WHEN** a card of a Visited spot with photo, tags Brunch, Coffee and Vegan, neighbourhood Mitte, city Berlin, price 2 and score 8.75 is shown
- **THEN** its card shows the photo, the name, exactly two tag chips, "Mitte, Berlin", "€€" and the badge "8.75", and links to `/eating-out/<id>`
- **proof:** component

#### Scenario: Sparse card shows no empty parts
- **WHEN** a card of a Want to go spot without photo, city, neighbourhood, price and tags is shown
- **THEN** its card shows the ImagePlaceholder and the name, and no location text, comma, price, chip or badge
- **proof:** component

### Requirement: Eating Out list
`/eating-out` SHALL show a "Visited | Want to go" segment with the number of matching spots on each side and the
spots of the chosen side as cards in a grid like the recipe archive (four columns on desktop, two on phone). Without a
`status` in the URL the segment SHALL be Visited, unless no spot is Visited and at least one is Want to go, then Want
to go. With no spots at all the page SHALL show an empty state (serif heading "Start your list", a short text and an
"Add spot" button to `/eating-out/new`, on the family EmptyState without an image like every other empty state of the
redesign) and no segment, filters or grid. With spots but none on the
chosen side it SHALL show a short line ("No visited spots yet." / "Nothing on your want-to-go list yet.") with "Add
spot". Segment, search, filters and sort SHALL live in the URL (`?status=&q=&tags=&city=&price=&sort=`) so reload and
back/forward restore them. Below 1024 px the page header SHALL carry an "Add spot" button. From 768 to 1023 px the spot search SHALL take its own row above the sort and city selects, so its placeholder is never cut off; from 1024 px it sits beside them (Rue, gate 7).

**Reason**: Scenarios dropped from this requirement: "Spot search keeps its placeholder whole at every width" (placeholder fit and box geometry at four widths (S10)). Left in the text with no scenario: the search taking its own row from 768 to 1023 px; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Default segment follows what exists
- **WHEN** the default status is derived for totals {visited 2, want 1}, {visited 0, want 2} and {visited 0, want 0}
- **THEN** it is `visited`, `want` and `visited`
- **proof:** unit

#### Scenario: Visited is the default segment
- **WHEN** `/eating-out` is opened with two Visited spots and one Want to go spot
- **THEN** Visited is selected, the segment reads "Visited 2" and "Want to go 1", and two cards are shown
- **proof:** e2e

#### Scenario: Want to go opens when nothing is visited
- **WHEN** `/eating-out` is opened with two Want to go spots and no Visited spot
- **THEN** Want to go is selected and both cards are shown
- **proof:** e2e

#### Scenario: Empty Eating Out invites the first spot
- **WHEN** `/eating-out` is opened with no spots
- **THEN** the heading "Start your list", its short text and an "Add spot" link to `/eating-out/new` are shown, and no segment, filter row or grid
- **proof:** e2e

#### Scenario: Empty side shows a short line
- **WHEN** only Want to go spots exist and the Visited side is chosen
- **THEN** "No visited spots yet." and an "Add spot" link to `/eating-out/new` are shown and no grid
- **proof:** e2e

#### Scenario: Eating Out view survives reload and back
- **WHEN** Want to go is chosen, then the tag chip Brunch, then Name sort, then the page is reloaded and Back is pressed
- **THEN** after the reload Want to go, Brunch and Name are still active, and after Back only Want to go and Brunch are
- **proof:** e2e

#### Scenario: Phone page carries Add spot
- **WHEN** `/eating-out` is opened on the phone project with spots
- **THEN** a visible "Add spot" link to `/eating-out/new` is in the page header
- **proof:** e2e

### Requirement: Spot photo transition
Opening a spot from its card SHALL use a shared-element view transition of the photo, like recipes: the card's photo
area and the spot page's hero SHALL carry the same `view-transition-name: spot-hero-<id>`, also when the spot has no
photo (the placeholder morphs the same way), and the transition SHALL run on the way back as well. Under reduced
motion there SHALL be no shared element and no view transition (instant navigation).

**Reason**: Scenarios dropped from this requirement: "Card and spot page share the photo" (view-transition names (S10, motion)); "Spot without photo morphs its placeholder" (view-transition names (S10, motion)); "Reduced motion skips the spot shared element" (reduced-motion CSS and view transition (S10, motion)). Left in the text with no scenario: the shared spot-hero name and the reduced-motion rule; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Spot photo carries over smoothly
- **WHEN** Rue opens a spot from the list and goes back in the running app
- **THEN** the photo (or placeholder) carries over between card and hero without a flash
- **proof:** manual (visual judgement by Rue at Gate 2)

## REMOVED Requirements

### Requirement: Eating Out on the shared shell
**Reason**: Both scenarios were render checks of a finished design phase (fonts, accent and overflow of four pages at two widths) and a journey that the other `spots-*` files already prove step by step; `e2e/spots-shell.test.ts` is deleted (S10). Overflow on the spot pages is covered by `e2e/layout-smoke.test.ts` (U8).
**Migration**: The behaviours (want/visited, score, ranks, search and filters, sort, Mark visited) stay in their own requirements; the shell itself belongs to the navigation and design-system capabilities.
