# Class Timetable: data and state

Add sample festival activities to a shared day and flag overlapping time windows.

Initial summary: **0 OVERLAPS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#name` (input, Activity)
- `#start` (input, Start)
- `#end` (input, End)
- `#add` (button, Add activity)

## Application outputs

- `#summary` (span)
- `#agenda` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 OVERLAPS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array contains Welcome 09:00–10:30. Add trims name and requires start/end with end>start. Derived sort by start and pairwise strict overlap count; adjacent windows do not conflict.

**Source-specific lifecycle:** Duplicate names/windows are allowed; same-day intervals overlap if each starts before the other ends. Summary counts unordered overlapping pairs, not unique conflicting activities. Removal targets current captured object while duplicate names can create identical accessible Remove labels. Invalid empty/reversed window returns with status, and later valid edits/removals do not clear prior status; compare actual rows/count. No real appointment booking.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 OVERLAPS |
| Example target | `#summary` |
| Example expected text | 1 OVERLAPS |

No real calendar, invites, reminders, export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
