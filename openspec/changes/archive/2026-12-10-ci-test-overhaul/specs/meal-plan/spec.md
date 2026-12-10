## MODIFIED Requirements

### Requirement: Week view
`/plan?week=<monday>` SHALL show one week Monday–Sunday (default: the week containing today) with the slots Breakfast,
Lunch, Dinner and Snacks per day, any number of entries per slot in position order, today highlighted
(`data-today`), and the controls previous week, next week and "This week". Each empty slot SHALL show an add
affordance. On phone the days SHALL be stacked vertically; at 1280 the week SHALL be a grid with the days as rows and
the four slots as columns (gate 4, "Desktop week states"), the first day starting inside the viewport and every day
left of the recipe rail. (Verify round 1: the old "seven days start at the same top edge" described the earlier
columns layout, which gate 4 replaced with rows.)

#### Scenario: Week query returns entries in day, slot and position order
- **WHEN** entries are added on Tuesday Dinner (two), Monday Snacks and Monday Breakfast and the week is read
- **THEN** they come Monday Breakfast, Monday Snacks, Tuesday Dinner 1, Tuesday Dinner 2, each with recipe title or text and servings
- **proof:** unit

#### Scenario: Week shows Monday to Sunday with four slots
- **WHEN** `/plan` is shown for the week of Monday 2026-10-19 with today set to Wednesday 2026-10-21
- **THEN** the days Mon 19 Oct to Sun 25 Oct are shown, each with Breakfast, Lunch, Dinner and Snacks
- **proof:** component

#### Scenario: Today is highlighted
- **WHEN** `/plan` is shown for the week of Monday 2026-10-19 with today set to Wednesday 2026-10-21, and then for the week of 2026-10-26
- **THEN** only Wednesday carries `data-today` and `aria-current="date"` in the first week, and no day does in the second
- **proof:** component

#### Scenario: Previous, next and This week
- **WHEN** next week is pressed, then previous twice, then "This week"
- **THEN** the URL's `week` is 2026-10-26, 2026-10-19, 2026-10-12 and finally 2026-10-19 again, with the matching days shown
- **proof:** e2e

#### Scenario: Empty week shows add affordances
- **WHEN** a week without entries is shown
- **THEN** every one of the 28 slots shows an add control
- **proof:** component

#### Scenario: Phone stacks the days and desktop shows the grid
- **WHEN** `/plan` is opened on phone and on desktop
- **THEN** on phone each day starts below the previous one; on desktop each day starts below the previous one as a row whose four slots sit side by side at one top edge, the first day starts inside the viewport, and every day fits the viewport width left of the recipe rail
- **proof:** e2e


### Requirement: Plan entries
An entry SHALL be either a recipe with servings (at least 1; default the recipe's servings) or a non-empty free text,
added from a slot's add control (recipe picker with search, or free text) and appended at the end of the slot. An entry's
servings or text SHALL be editable and an entry deletable. Empty free text SHALL be rejected with "Enter a recipe or some
text" and servings below 1 with "Servings must be at least 1".

#### Scenario: Empty free text is rejected
- **WHEN** a free-text entry with text "  " is added
- **THEN** adding fails with the message for `text` and nothing is stored
- **proof:** unit

#### Scenario: Servings below 1 are rejected in the plan
- **WHEN** a recipe entry with servings 0 is added, or an entry is updated to servings 0
- **THEN** the call fails with "Servings must be at least 1" and nothing changes
- **proof:** unit

#### Scenario: Entry servings and text can be edited
- **WHEN** a recipe entry's servings are set to 6 and a free-text entry's text to "Leftover soup"
- **THEN** the week shows 6 servings and "Leftover soup"
- **proof:** unit

#### Scenario: Add a recipe entry with the picker
- **WHEN** Tuesday Dinner's add control is used, "lasagne" is searched in the picker, the 2-serving Lasagne picked and servings set to 4
- **THEN** Tuesday Dinner shows Lasagne with 4 servings, and the picker had preselected 2 servings
- **proof:** e2e

#### Scenario: Add a free-text entry
- **WHEN** "Pizza night" is added as free text to Friday Dinner
- **THEN** Friday Dinner shows "Pizza night"
- **proof:** e2e

#### Scenario: Empty free text shows an error
- **WHEN** an empty free text is added from the Add dialog and the server answers with its message
- **THEN** "Enter a recipe or some text" is shown in the dialog, which stays open (the server's answer and that nothing is stored are proven by the unit scenario "Empty free text is rejected")
- **proof:** component

#### Scenario: Edit and delete an entry
- **WHEN** an entry's servings are changed to 3 from its menu and another entry is deleted
- **THEN** the first shows 3 servings after a reload and the second is gone
- **proof:** e2e


### Requirement: Desktop week states
From the posture switch (1024 px) `/plan` SHALL show the shown week as 7 days × 4 slots, the days as rows and the slots as columns (gate 4), with the recipe picker aside as the drag source (hidden on touch devices, where the add controls and menus do the job), the slot Add dialog, the entry options (Change servings or Edit text, Move to…, Delete), Copy week, Previous week / Next week / This week and `?week=`, with the behaviour of the existing plan requirements, styled with fingerprint roles only. Every state SHALL stay readable without horizontal page scroll: an empty week, a slot with five or more entries, long free text and entries whose recipe was deleted (shown as text). Every drag SHALL keep its Move to… alternative.

**Reason**: Scenarios dropped from this requirement: "Slot with five entries stays readable" (box geometry at two widths (S10, five-entry matrix)). Left in the text with no scenario: readable slots with five or more entries; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Empty week offers an add control in every slot
- **WHEN** an empty week is opened at 1280×800
- **THEN** 28 slots are shown, each with an add control named "Add to <Weekday> <Slot>", and the recipe picker named "Recipes" is visible
- **proof:** component

#### Scenario: Entry of a deleted recipe reads as text
- **WHEN** `/plan` is shown with an entry whose recipe was deleted (the plan keeps the recipe's title as the entry's text)
- **THEN** its entry shows the recipe's title as free text with "Edit text" in its options
- **proof:** component

#### Scenario: Picker shows the plate and No times for a bare recipe
- **WHEN** at 1280×800 the archive holds "Weeknight dal" with no photo and no times and "Village salad" with 10 minutes
- **THEN** the picker shows "Weeknight dal" with the plate of its first letter "W" (the Recipes list's monogram, signed hi-fi) and "No times", and "Village salad" with "10 min" (verify round 3)
- **proof:** component

#### Scenario: Every drag has a Move to alternative on the desktop
- **WHEN** at 1280×800 an entry's options are opened by keyboard and "Move to…" moves it to Friday Lunch
- **THEN** the entry is in Friday Lunch after a reload, without any pointer drag
- **proof:** e2e


### Requirement: Plan on the phone
Below the posture switch (phones and tablets, 768–1023 px included, gate 4) `/plan` SHALL stack the seven days vertically in one column, each day with its four slots, today marked with `aria-current="date"` and scrolled to the top of the view on load when the shown week contains today (otherwise the view starts at Monday). An empty day SHALL render compact (shorter than a day with one entry) while still offering its four add controls. A day whose last entry is deleted or moved away SHALL keep its layout until that entry has faded out, and only then turn compact, its add controls settling into their places; under reduced motion it turns compact at once (verify round 3). Every action SHALL be reachable through menus and dialogs; no action SHALL need a drag.

**Reason**: Scenarios dropped from this requirement: "Tablet width stacks the days in one column" (box geometry at two widths (S10, tablet stacking); the phone stacking stays in "Days are stacked on the phone"); "Empty days are compact" (box geometry (S10, compact days)); "A day turns compact once its last entry is gone" (frame-by-frame motion and geometry check (S10, compact days)). Left in the text with no scenario: the stacked tablet layout and the compact empty day; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Days are stacked on the phone
- **WHEN** `/plan` is opened at 390×844
- **THEN** the seven days appear top to bottom in Monday-to-Sunday order, each day's left edge at the same x, and no day sits beside another
- **proof:** e2e

#### Scenario: Picker is hidden on touch at desktop width
- **WHEN** `/plan` is opened at 1280×800 in a touch context (coarse pointer)
- **THEN** no recipe picker is shown and every slot still offers its "Add to <Weekday> <Slot>" control
- **proof:** e2e

#### Scenario: Today is marked and first in view
- **WHEN** the test clock is set to a Thursday and `/plan` is opened at 390×844
- **THEN** Thursday carries `aria-current="date"` and its heading is inside the viewport's top third without scrolling by the user
- **proof:** e2e

#### Scenario: Past week starts at Monday
- **WHEN** `/plan?week=<a date four weeks back>` is opened at 390×844
- **THEN** no day carries `aria-current="date"` and the page is scrolled to the top with Monday visible
- **proof:** e2e

#### Scenario: Phone plan works without drag
- **WHEN** at 390×844 a recipe entry is added through an add control, its servings changed, moved with "Move to…" to Saturday Dinner and deleted from its options menu
- **THEN** each step is reflected after a reload and no step used a drag
- **proof:** e2e
