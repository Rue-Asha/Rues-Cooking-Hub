## MODIFIED Requirements

### Requirement: List states and one-handed use
`/list` SHALL show the add field, "Add from plan", To buy grouped by the nine aisles, the "Checked N" group, the item editor, the category menu and "Clear checked" with the behaviour of the existing list requirements (deletes immediate, gate-1 #3), styled with fingerprint roles only. Every state SHALL stay readable without horizontal page scroll down to 320 px: empty list, only checked items, 80+ items, long names and amounts. On the phone each item's checkbox, name (edit) and category control SHALL be at least 44×44 px so the list can be ticked off one-handed.

**Reason**: Scenarios dropped from this requirement: "Long names and amounts wrap" (wrapping and box geometry at 320 px (S10); the full name and amount stay shown, carried by a plain `Item` component test); "Item targets are thumb-sized on the phone" (target sizes (S10, thumb sizes)). Left in the text with no scenario: 44×44 px targets on the phone, which rest on Rue's visual judgement. The 320 px wrap and overflow check of a long name and amount exists as the component test `src/lib/list/Item.component.test.ts` › "a long name and a long amount are shown in full"; sideways page scroll across the whole list rests on `layout-smoke` and the nightly width matrix.

#### Scenario: Empty list shows Nothing to buy
- **WHEN** `/list` is opened with no items
- **THEN** "Nothing to buy" and its hint are shown, the Checked group says "Tick things off as you shop; they gather here." and "Clear checked" is disabled
- **proof:** component

#### Scenario: Only checked items
- **WHEN** a list whose three items are all checked is opened
- **THEN** "Nothing to buy" is shown, the Checked group is named "Checked 3" and "Clear checked" is enabled
- **proof:** component

#### Scenario: Eighty items in nine aisles stay usable
- **WHEN** 80 items spread over all nine categories are shown on `/list`
- **THEN** the nine groups appear in aisle order with their counts, and "item 72" is the last row of Other
- **proof:** component

#### Scenario: Ticking off one-handed feels right in the shop
- **WHEN** Rue ticks off a real list on the phone with one hand
- **THEN** each tick lands on the intended item and the moved item is easy to follow
- **proof:** manual (real hardware and feel, Rue at gate 7)
