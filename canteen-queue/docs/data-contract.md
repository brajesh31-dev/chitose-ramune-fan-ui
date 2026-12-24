# Canteen Queue: data and state

Manage sample canteen order numbers with first-in serving and undo.

Initial summary: **2 WAITING**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#next` (button, Add order)
- `#serve` (button, Serve first)
- `#undo` (button, Undo serve)

## Application outputs

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 WAITING`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Waiting array initial [101,102], next ID 103 increments monotonically, served stack. Serve shifts front, Undo unshifts most recent served number.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 2 WAITING |
| Example target | `#summary` |
| Example expected text | 2 WAITING |

No real orders, payment, queue service or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
