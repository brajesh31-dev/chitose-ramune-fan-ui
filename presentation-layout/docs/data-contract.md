# Presentation Layout: data and state

Switch sample classroom presentation between split, title and stacked layouts.

Initial summary: **SPLIT LAYOUT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#layout` (select, Layout); options: split, stacked, title
- `#title` (input, Heading)

## Application outputs

- `#summary` (span)
- `#slide` (div)
- `#heading` (strong)
- `#content` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `STACKED LAYOUT`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Title layout uses the native hidden property on the existing content node; the stylesheet makes hidden content display:none. Switching back restores that node rather than rebuilding or discarding its text. Split uses two grid columns; stacked and title use one. Heading text is mirrored verbatim and summary reports selected layout even if heading is empty. No slide creation, download or presentation integration beyond this local preview.

## State transitions and invariants

Native title and layout options, CSS data-layout drives layout. title hides content, stacked/split show; title text safely reflected.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | SPLIT LAYOUT |
| Example target | `#summary` |
| Example expected text | STACKED LAYOUT |

No slideshow export, publishing or online content. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
