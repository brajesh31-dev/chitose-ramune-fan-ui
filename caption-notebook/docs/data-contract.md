# Caption Notebook: data and state

Edit sample captions for three photos and download the original caption collection.

Initial summary: **0 CAPTIONED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#photo` (select, Photo); options: Gate, Picnic, Banner
- `#caption` (textarea, Caption)
- `#save` (button, Save)
- `#export` (button, Export captions)

## Application outputs

- `#summary` (span)
- `#captions` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 CAPTIONED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

**Source-specific lifecycle:** Selecting another photo has no change listener and does not load its stored caption into input. Save reads current selected key and trimmed nonblank text, overwrites existing value without reordering key. Blank save silently does nothing (cannot remove a caption). Export remains enabled on empty Map and serializes {} to captions.json; otherwise object maps existing photo keys to strings with two-space indent/trailing newline. No image or remote gallery.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 CAPTIONED |
| Example target | `#summary` |
| Example expected text | 1 CAPTIONED |

captions.json object mapping photo names to strings; no remote gallery. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
