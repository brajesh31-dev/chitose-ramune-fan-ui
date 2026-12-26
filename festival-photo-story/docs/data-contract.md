# Festival Photo Story: data and state

Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits.

Initial summary: **4 UNIQUE PRINTS · GRID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#position` (select, Position); options: Frame 1, Frame 2, Frame 3, Frame 4
- `#move` (button, Swap selected print into frame)
- `#caption` (input, Caption for selected print)
- `#save` (button, Save caption)
- `#layout` (select, Layout); options: Two-column collage, Story strip
- `#undo` (button, Undo)
- `#export` (button, Export collage)

## Application outputs

- `#summary` (span)
- `#prints` (div)
- `#collage` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `4 UNIQUE PRINTS · STRIP`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Source-specific lifecycle:** Selection and any successful move/save/layout/undo redraw set the caption field to stored caption for selected photo, so unsaved typing can be discarded. Only explicit Save trims and stores nonblank caption; empty save rejects without snapshot. Same-frame move no-op; accepted caption/move/layout snapshot order,captions,layout but not selected photo. Export reads stored caption array, not unsaved field, and writes festival-photo-story.json (layout, ordered prints photo/caption), not image bytes. Hardcoded art URL holds this chapter source-only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 UNIQUE PRINTS · GRID |
| Example target | `#summary` |
| Example expected text | 4 UNIQUE PRINTS · STRIP |

festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
