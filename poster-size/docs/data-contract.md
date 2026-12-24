# Poster Size: data and state

Preview the area and ratio of a sample festival poster.

Initial summary: **600 SQUARE UNITS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#width` (input, Width units)
- `#height` (input, Height units)

## Application outputs

- `#summary` (span)
- `#poster` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `900 SQUARE UNITS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Two native ranges width/height map to width percent w/40 and CSS aspect ratio w/h. Summary is arithmetic area in fictional square units.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 600 SQUARE UNITS |
| Example target | `#summary` |
| Example expected text | 900 SQUARE UNITS |

No printing service, actual units or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
