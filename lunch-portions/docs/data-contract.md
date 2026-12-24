# Lunch Portions: data and state

Calculate sample spare picnic portions from individual servings, guests and extra portions.

Initial summary: **LIVE RESULT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#people` (input, Sample guests)
- `#servings` (input, Portions per guest)
- `#extra` (input, Extra portions)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

The executable example expects `#result` to become `24 portions`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE RESULT |
| Example target | `#result` |
| Example expected text | 24 portions |

No nutrition, catering order or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
