# Quote Card: data and state

Set original text, visual alignment and font size for a sample magazine quote card.

Initial summary: **26 CHARACTERS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#text` (textarea, Original quote)
- `#align` (select, Alignment); options: left, center, right
- `#size` (input, Size)

## Application outputs

- `#summary` (span)
- `#quote` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5 CHARACTERS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Text projected into quote, native alignment sets CSS textAlign and size sets fontSize. Summary text length counts JS UTF-16 units.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 26 CHARACTERS |
| Example target | `#summary` |
| Example expected text | 5 CHARACTERS |

No official dialogue, publishing or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
