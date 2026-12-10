## MODIFIED Requirements

### Requirement: Tag manager states
`/recipes/tags` SHALL show the tag list with counts, rename (a rename onto an existing name merges, with the status "Merged <from> into <into>") and the delete dialog, with the behaviour of the existing tag manager requirement, styled with fingerprint roles only. It SHALL stay readable without horizontal page scroll down to 320 px with no tags and with long names.

#### Scenario: No tags shows the empty state
- **WHEN** every tag is deleted and `/recipes/tags` is opened at 390×844
- **THEN** the context label reads "0 tags", the empty state "No tags yet" with "Tags are added while you edit a recipe." (gate 5) and the link "All recipes" is shown, and no list item exists
- **proof:** e2e

#### Scenario: Long tag names stay reachable in the manager
- **WHEN** a tag with a 60-character name is shown and its rename form opened
- **THEN** the full name, "Rename <name>" and "Delete <name>" are reachable and the rename field shows the name
- **proof:** e2e

#### Scenario: Merge reports both names
- **WHEN** "Desserts" is renamed to "dessert" while "Dessert" exists
- **THEN** the status reads "Merged Desserts into Dessert" and one tag "Dessert" remains with both tags' recipes
- **proof:** e2e
