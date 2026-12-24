# Weather Schedule: data and state

Choose an imaginary weather scenario and see alternate sample festival activity cards.

Initial summary: **SUNNY PLAN**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sky` (select, Fictional sky); options: Sunny, Cloudy, Rainy

## Application outputs

- `#summary` (span)
- `#plans` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `RAINY PLAN`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Fixed object maps Sunny, Cloudy, Rainy to two activity strings each. Selection changes derived rows only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | SUNNY PLAN |
| Example target | `#summary` |
| Example expected text | RAINY PLAN |

No weather API, forecast, advice or scheduling. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
