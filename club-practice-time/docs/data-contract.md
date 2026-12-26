# Club Practice Time: data and state

Calculate sample club activity minutes across sessions and breaks.

Initial summary: **LIVE RESULT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Sessions)
- `#minutes` (input, Minutes each)
- `#breaks` (input, Break between sessions)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

The executable example expects `#result` to become `70 minutes`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

A blank Breaks field coerces to zero and passes the valid range; blank Count or Minutes becomes zero and fails its positive bound. Breaks are counted between sessions only (count minus one), not after last session. Invalid input replaces result, summary and status; valid edits restore all three. This is fictional schedule arithmetic, not real athletic programming, exertion or health advice.

## State transitions and invariants

Integer count 1–20, minutes 1–120, breaks 0–30; count×minutes+(count−1)×break; blank breaks currently coerces zero. Invalid dash.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE RESULT |
| Example target | `#result` |
| Example expected text | 70 minutes |

No coaching, health advice, scheduling, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
