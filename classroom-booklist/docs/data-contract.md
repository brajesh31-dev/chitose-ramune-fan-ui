# Classroom Booklist: data and state

Track sample classroom books still to read, with independent completion and filtering.

Initial summary: **0/4 READ**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#hide` (native checkbox, Hide completed)
- `#clear` (button, Reset completion)

## Application outputs

- `#summary` (span)
- `#list` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 READ`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Hide completed is a labeled native checkbox, independent of the four-title completion Set. Marking a visible row while Hide is on removes it immediately; switching Hide off reveals completed selections. Reset empties the Set without changing Hide. The summary counts all completed titles, not just visible rows. The list rebuilds its checkbox nodes without restoring their focus; verify where keyboard focus moves after checking. No actual book records or lending service.

## State transitions and invariants

Four fixed fictional book names; Set of completed original indices. Hide filters display, not completion. Clear empties Set.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 READ |
| Example target | `#summary` |
| Example expected text | 1/4 READ |

No real student record, reading advice or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
