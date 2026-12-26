# Photo Icon Match: data and state

Match pairs of sample festival symbols with keyboard-accessible memory cards.

Initial summary: **0/3 MATCHES · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Reset game)

## Application outputs

- `#summary` (span)
- `#deck` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/3 MATCHES · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Matched cards remain native enabled, not disabled, but the handler ignores matched picks. One edge case: after a mismatch, clicking a matched card clears the internal open list before returning without redraw, so the two previously exposed cards can appear briefly stale until the next valid unmatched activation. A repeated single unmatched selection is ignored. Correct match and other accepted redraws restore focus to the clicked replacement. Reset uses the identical fixed deck; no shuffle or saved scoring.

## State transitions and invariants

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/3 MATCHES · 0 MOVES |
| Example target | `#summary` |
| Example expected text | 1/3 MATCHES · 1 MOVES |

No scoring service, audio or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
