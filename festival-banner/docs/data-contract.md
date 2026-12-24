# Festival Banner: data and state

Customize festival banner title, stripe color and stripe pitch in a live graphic preview.

Initial summary: **24 PX STRIPES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#text` (input, Text)
- `#color` (input, Stripe)
- `#pitch` (input, Pitch)

## Application outputs

- `#summary` (span)
- `#banner` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `30 PX STRIPES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Text and color native inputs, pitch range; preview text via textContent and repeating linear gradient with first/second bands of equal pitch.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 24 PX STRIPES |
| Example target | `#summary` |
| Example expected text | 30 PX STRIPES |

No banner publishing or exported image. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
