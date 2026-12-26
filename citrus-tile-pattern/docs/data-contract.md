# Citrus Tile Pattern: data and state

Cycle decorative citrus colors in a symmetric grid pattern.

Initial summary: **0 COLORED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#mirror` (native checkbox, Mirror across center)
- `#reset` (button, Reset tiles)

## Application outputs

- `#summary` (span)
- `#tiles` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 COLORED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Mirror across center is a labeled checkbox used on future tile activation only; toggling it does not retroactively symmetrize the grid. Paired column is the horizontal reflection in the same four-column row. Reset restores first palette entry on all tiles and retains mirror setting. Colored means nonzero palette index (all base tiles already visibly colored). Buttons are rebuilt, then focus is restored to the activated tile.

## State transitions and invariants

12 numeric color indices 0–2, three color palette values. Click cycles; mirror checkbox applies same next value to reflected column within row. Reset zeros all.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 COLORED |
| Example target | `#summary` |
| Example expected text | 2 COLORED |

No physical tile construction or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
