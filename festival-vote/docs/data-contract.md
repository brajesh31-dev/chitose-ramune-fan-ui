# Festival Vote: data and state

Tally sample anonymous local votes for original festival options, with undo and no external submissions.

Initial summary: **0 VOTES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#undo` (button, Undo last vote)

## Application outputs

- `#summary` (span)
- `#results` (div)
- `#choices` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 VOTES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Repeated votes for the same choice are permitted; no identity, authentication or one-person rule is implemented. Native progress max uses the leading choice count or one when all zero, not number of votes total. Undo is last-in-first-out by choice index and relies on native disabled state when history is empty; the raw callback does not validate a missing history entry. Only local fictional tally, not a real survey or election.

## State transitions and invariants

Three fixed options and counts; each vote increments option and records its index in history. Undo decrements latest vote only, disabled when history empty. Meter max is largest count or 1.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 VOTES |
| Example target | `#summary` |
| Example expected text | 1 VOTES |

No real voting, external submission or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
