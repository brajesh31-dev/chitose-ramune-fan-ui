# Album Bookmarks: data and state

Bookmark sample album pages without duplicates and export the sorted page list.

Initial summary: **0 BOOKMARKS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#page` (input, Page)
- `#add` (button, Add bookmark)
- `#export` (button, Export bookmarks)

## Application outputs

- `#summary` (span)
- `#pages` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 BOOKMARKS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Blank numeric input becomes zero and is rejected; decimal non-integers or values outside 1–40 are silently ignored. Adding an existing page is idempotent. The input is not cleared on Add; removing a row rebuilds the list and has no explicit focus restoration. Both list and exported array sort numerically, even when inserted out of order. Export available when empty yields an empty array; no download executed in this review.

## State transitions and invariants

Set integers 1–40, Add validates integer and range; display and export ascending. Remove deletes exact number.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 BOOKMARKS |
| Example target | `#summary` |
| Example expected text | 1 BOOKMARKS |

album-bookmarks.json sorted integer array, no remote book service. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
