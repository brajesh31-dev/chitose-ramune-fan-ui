# Whiteboard Tasks: data and state

Add original sample class tasks, move them to complete and delete entries.

Initial summary: **0/0 COMPLETE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#task` (input, Task)
- `#add` (button, Add task)

## Application outputs

- `#summary` (span)
- `#board` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/1 COMPLETE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Add trims the current input and rejects empty or exact duplicate task names silently, with case-sensitive comparison. It does not clear the input or display a rejection status. Toggling changes completion on the matching local object; removal splices its current array index and updates denominator. Duplicate-looking names with different case are distinct. Redraw rebuilds row controls and does not explicitly restore focus; no synchronization or task assignment service.

## State transitions and invariants

Array tasks {n,done}; add trimmed nonempty exact unique name; Toggle mutates flag; Remove splice by index.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/0 COMPLETE |
| Example target | `#summary` |
| Example expected text | 1/1 COMPLETE |

No real classroom work tracking, personal data or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
