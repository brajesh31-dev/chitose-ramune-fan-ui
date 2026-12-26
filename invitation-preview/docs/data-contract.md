# Invitation Preview: data and state

Compose and preview a fictional school festival invitation without sending it.

Initial summary: **PREVIEW COMPLETE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Event title)
- `#date` (input, Date)
- `#place` (input, Imagined venue)

## Application outputs

- `#summary` (span)
- `#invite` (div)
- `#title-out` (h3)
- `#date-out` (p)
- `#place-out` (p)
- `#status` (p, role=status)

The executable example expects `#summary` to become `INCOMPLETE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Native date value is mirrored as its ISO text, not localized or time-zone converted. Title and place remain verbatim in preview while their trimmed nonempty values determine readiness. PREVIEW COMPLETE is a presence check, not validation of calendar availability, authorization or any actual invitation delivery. No contact, email, event creation, upload or file export occurs.

## State transitions and invariants

Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | PREVIEW COMPLETE |
| Example target | `#summary` |
| Example expected text | INCOMPLETE |

No invitation email, calendar sync, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
