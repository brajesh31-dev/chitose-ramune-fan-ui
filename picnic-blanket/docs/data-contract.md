# Picnic Blanket: data and state

Lay out sample picnic blanket spots and count the chosen places.

Initial summary: **0 PLACES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear blanket)

## Application outputs

- `#summary` (span)
- `#blanket` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 PLACES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Set of selected zero-based indices 0–11; buttons fixed, pressed reflects membership. Clear empties set.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 PLACES |
| Example target | `#summary` |
| Example expected text | 1 PLACES |

No real seating plan or reservation. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
