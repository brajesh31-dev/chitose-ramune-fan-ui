# Photo Print Sort: data and state

Arrange sample festival photo prints by title, time or favorite status.

Initial summary: **4 PRINTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sort` (select, Order); options: Time, Title, Favorites
- `#only` (input, unlabeled visual button)

## Application outputs

- `#summary` (span)
- `#prints` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 PRINTS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four static title/time records with stable original indices; a Set contains favorite IDs. Sorting derives a fresh array; filter affects visible rows only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 PRINTS |
| Example target | `#summary` |
| Example expected text | 1 PRINTS |

No export, real photo library or image editing. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
