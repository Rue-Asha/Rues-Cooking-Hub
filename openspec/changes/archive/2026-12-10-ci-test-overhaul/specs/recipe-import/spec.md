## MODIFIED Requirements

### Requirement: Import states on every width
`/recipes/new` SHALL show every import state (initial, reading, preview, fallback, duplicate, invalid link, restored draft) with the behaviour of the existing import requirements, styled with fingerprint roles only, and stay usable without horizontal page scroll down to 320 px with overlong input.

**Reason**: Scenarios dropped from this requirement: "Import states render at three widths" (three-width renders are geometry (S10, D7); each state's text is proven by the Import flow scenarios). Left in the text with no scenario: "usable without horizontal page scroll down to 320 px"; accepted, they rest on Rue's visual judgement and, for sideways scroll, on `layout-smoke` and the nightly width matrix.

#### Scenario: Long link and title stay usable in the import
- **WHEN** a 400-character link is pasted and the fixture page yields a 120-character title, at 320×640
- **THEN** the link field, the "Already in your archive" or "Read from <host>" status and the preview's title are fully reachable and the document's `scrollWidth` is at most its `clientWidth`
- **proof:** e2e
