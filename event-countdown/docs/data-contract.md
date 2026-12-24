# Event Countdown: data and state

Calculate days between two selected sample festival dates.

Initial summary: **UNTIL EVENT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#today` (input, Planning date)
- `#event` (input, Event date)

## Application outputs

- `#summary` (span)
- `#count` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `EVENT TODAY`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Native two date strings parsed as UTC date-only values. Difference in milliseconds /86400000 rounded; absolute count and signed summary. Invalid blanks only change summary.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | UNTIL EVENT |
| Example target | `#summary` |
| Example expected text | EVENT TODAY |

No real clock, scheduled reminder, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
