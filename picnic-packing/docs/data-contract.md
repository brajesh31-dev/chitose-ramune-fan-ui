# Picnic Packing: data and state

Check sample picnic equipment, track item progress and reset.

Initial summary: **0/4 PACKED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Reset packing)

## Application outputs

- `#summary` (span)
- `#meter` (progress)
- `#items` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 PACKED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four generated native checkboxes and progress meter; count derives from checked DOM state. Reset clears all.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 PACKED |
| Example target | `#summary` |
| Example expected text | 1/4 PACKED |

No real travel/purchase, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
