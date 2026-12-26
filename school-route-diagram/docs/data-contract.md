# School Route Diagram: data and state

Select an imaginary festival walking route and highlight its decorative map segments, not real navigation.

Initial summary: **Gate → Gallery → Stage**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#route` (select, Route); options: Gallery, Picnic

## Application outputs

- `#summary` (span)
- `#map` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `Gate → Picnic → Stage`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

The two routes are fixed arrays of schematic vertex indices, not computed from coordinates. Every draw rebuilds the four sides of the diagram and highlights only edges connecting consecutive route vertices regardless of edge direction. Select changes the local summary and path, not a shortest path calculation, geolocation, real school map or travel distance. SVG coordinates are decorative units with no geographic meaning.

## State transitions and invariants

Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | Gate → Gallery → Stage |
| Example target | `#summary` |
| Example expected text | Gate → Picnic → Stage |

No navigation, maps, safety guidance or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
