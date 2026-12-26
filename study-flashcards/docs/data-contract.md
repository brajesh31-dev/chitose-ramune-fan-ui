# Study Flashcards: data and state

Review original sample vocabulary flashcards, flip the answer and move through the deck.

Initial summary: **1/3 · QUESTION**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#flip` (button, Flip card)
- `#prev` (button, Previous)
- `#next` (button, Next)

## Application outputs

- `#summary` (span)
- `#card` (div)
- `#status` (p, role=status)

The executable example expects `#card` to become `Blue-green`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Flip toggles the current side without moving the index. Previous and Next reset side to Question even when leaving a revealed answer. Navigation is disabled at endpoint by the native button property; the raw handlers do not separately clamp the index, so preserve ordinary enabled activation. The deck is fixed, not shuffled, graded or adapted.

## State transitions and invariants

Three fixed [prompt,answer] pairs, index 0–2 and flip flag. Prev/Next reset flip false, disabled at ends.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 1/3 · QUESTION |
| Example target | `#card` |
| Example expected text | Blue-green |

No grade, adaptive learning, external content or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
