## MODIFIED Requirements

### Requirement: Recipe fields and validation
A recipe SHALL have a title (required, not blank), description, hero image, source URL, servings (integer, default 2,
at least 1), prep and cook minutes (whole numbers ≥ 0 or empty), tags, ingredient sections, step sections, notes
(Markdown) and a favourite flag. The server SHALL reject invalid input with field messages from `src/lib/copy.ts`
("Title is required", "Servings must be at least 1", "Enter whole minutes, 0 or more") and store nothing.

#### Scenario: Recipe saved with all fields
- **WHEN** a recipe with every field set, two ingredient sections and two step sections is created and read back
- **THEN** every field, section title, line order and tag comes back as entered, ingredient lines with their original text and parse
- **proof:** unit

#### Scenario: Server rejects invalid recipe input
- **WHEN** a recipe is created with a blank title, with servings 0, or with prep or cook minutes that are negative or not whole
- **THEN** creation fails with the field message for `title`, `servings`, `prepMinutes` or `cookMinutes` and no recipe is stored
- **proof:** unit

#### Scenario: Empty title blocks saving the form
- **WHEN** the form is saved with an empty title
- **THEN** "Title is required" is shown at the title field, the page stays on the form and the archive is unchanged
- **proof:** e2e

#### Scenario: Servings below 1 are rejected in the form
- **WHEN** the form is saved with servings 0
- **THEN** "Servings must be at least 1" is shown at the servings field and nothing is saved
- **proof:** e2e

#### Scenario: New recipe defaults to 2 servings
- **WHEN** "Start from scratch" opens the form
- **THEN** the servings field holds 2
- **proof:** unit (the load's draft); component ("the servings field shows the loaded default of 2")

### Requirement: Local draft of an unsaved recipe
A new or imported recipe form with edits SHALL keep a draft in the browser (one draft, the form's fields and image link, not a chosen photo file). Opening `/recipes/new` or `/recipes/new/form` while a draft exists SHALL show the form prefilled from it with the status "Restored your unsaved draft" and a "Discard draft" action. A successful save, "Discard draft" and "Discard" in the discard dialog SHALL clear the draft. A form equal to its starting state SHALL keep no draft. Unavailable browser storage SHALL leave the form working without a draft and without an error. Recipes being edited SHALL have no draft.

#### Scenario: Draft round-trips through storage
- **WHEN** a draft with a title, an ingredient section and an image link is saved and loaded
- **THEN** the loaded draft equals the saved one
- **proof:** unit

#### Scenario: Unreadable or unavailable storage yields no draft
- **WHEN** the stored value is not valid JSON, has another version, or the storage throws
- **THEN** loading returns no draft, saving does not throw
- **proof:** unit

#### Scenario: Clearing removes the draft
- **WHEN** a draft is saved and then cleared
- **THEN** loading returns no draft
- **proof:** unit

#### Scenario: Unchanged form keeps no draft
- **WHEN** a form equal to its starting state is checked for keeping
- **THEN** it is not worth keeping, and a form with a changed title is
- **proof:** unit

#### Scenario: Draft comparison ignores key order and a malformed draft is not loaded
- **WHEN** a form with the same values in another key order is checked for keeping, and a stored draft has a wrongly shaped form
- **THEN** the form is not worth keeping, and loading returns no draft
- **proof:** unit

#### Scenario: Draft survives a reload
- **WHEN** a title is typed into the new recipe form and the page is reloaded
- **THEN** the form shows that title and "Restored your unsaved draft"
- **proof:** component

#### Scenario: Save and discard clear the draft
- **WHEN** a restored draft is saved, and separately "Discard draft" is pressed on another restored draft
- **THEN** reopening `/recipes/new/form` shows an empty form without the status in both cases
- **proof:** component

#### Scenario: Imported preview survives a reload
- **WHEN** a recipe is imported, its title edited and the page reloaded
- **THEN** `/recipes/new` shows the "Recipe preview" form with the edited title and "Restored your unsaved draft"
- **proof:** e2e ("A restored import keeps saying where it was read from, also after the next edit and reload")

### Requirement: One save action on the recipe form
The recipe form (import preview, `/recipes/new/form`, `/recipes/[id]/edit`) SHALL offer exactly one "Save recipe" button and one "Cancel" in a bar that sticks to the bottom of the viewport (on the phone directly above the phone bar), reachable from anywhere in a long form (placement fixed at gate 4, copy at gate 5); while saving it SHALL read "Saving…" and be disabled. This replaces the doubled save before and after the fields.

**Reason**: Scenarios dropped from this requirement: "Save stays reachable in a long form" (sticky-bar and phone-bar geometry (S10, D7); saving a long form is proven by "Edit changes are saved"). Left in the text with no scenario: the Save bar sticking above the phone bar; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Recipe form has one Save recipe
- **WHEN** `/recipes/new/form`, a recipe's edit page and an import preview are opened
- **THEN** each exposes exactly one button named "Save recipe" and one "Cancel"
- **proof:** e2e

### Requirement: Recipe form states
The recipe form SHALL keep its behaviour (sections, live parse, photo, tags, source, notes, validation, unsaved-changes guard, local draft with "Restored your unsaved draft" and "Discard draft"), styled with fingerprint roles only, laid out in two columns from 768 px (gate 4), and stay usable without horizontal page scroll down to 320 px with 50+ ingredients and overlong text. Photo errors SHALL show at the photo field and keep the form's input.

#### Scenario: HEIC photo the server cannot read is rejected
- **WHEN** a file `photo.heic` of type `image/heic` that is not a decodable image is chosen and the recipe saved
- **THEN** "That file isn't an image" is shown at the photo field, the recipe is not saved and the other fields keep their input
- **proof:** e2e

#### Scenario: Fifty ingredient lines stay usable
- **WHEN** 50 ingredient lines of 120 characters are entered at 320×640
- **THEN** every line and its parse preview are reachable, "Add line" is still available, and the document's `scrollWidth` is at most its `clientWidth`
- **proof:** e2e

#### Scenario: A new recipe form starts with one line, the plate and four suggestions
- **WHEN** `/recipes/new/form` is opened while the archive holds 12 tags
- **THEN** the ingredients hold one line with no "Remove line", the empty photo is the "No photo yet" plate showing "N" (of "New recipe"), and four tag suggestions are shown; typing part of a tag name shows at most four matching suggestions (signed hi-fi, verify rounds 2 and 3)
- **proof:** component

#### Scenario: An edited recipe without a title keeps a neutral plate
- **WHEN** a recipe without a photo is opened for editing and its title is cleared
- **THEN** the "No photo yet" plate shows no letter (no "N" of "New recipe"); only `/recipes/new/form` borrows the "N" while its title is empty (verify round 3)
- **proof:** component

#### Scenario: Restored draft offers Discard draft on the new form
- **WHEN** a title is typed on `/recipes/new/form`, the page is reloaded at 390×844
- **THEN** "Restored your unsaved draft" and "Discard draft" are shown with the typed title, and "Discard draft" empties the form
- **proof:** e2e
