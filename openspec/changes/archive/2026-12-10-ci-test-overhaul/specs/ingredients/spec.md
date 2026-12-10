## MODIFIED Requirements

### Requirement: Live parse preview
The recipe form SHALL show, under each ingredient line, its parse (quantity · unit · name) and update it while typing.

#### Scenario: Parse preview updates while typing
- **WHEN** `200g` and then ` butter, softened` are typed into an ingredient line
- **THEN** the preview first shows quantity 200 and unit g, and then quantity 200 · g · butter with the note softened
- **proof:** component
