# Ramune Color: data and state

Change the decorative color and label of an imaginary soda bottle graphic.

Initial summary: **#79CFDC**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#color` (input, Glass color)
- `#label` (input, Label)

## Application outputs

- `#summary` (span)
- `#bottle` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `#FFDB60`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Color hex and label string regenerate SVG bottle path, label rectangle and text; summary uppercase hex. No state beyond input values.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | #79CFDC |
| Example target | `#summary` |
| Example expected text | #FFDB60 |

No drink recipe, brand asset, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
