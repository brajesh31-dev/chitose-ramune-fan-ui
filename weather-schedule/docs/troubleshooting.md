# Weather Schedule: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Choose Rainy for a fictional alternate activity plan.

Expected result: `#summary` contains `RAINY PLAN`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/weather-schedule.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=weather-schedule node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select and textual plan name, not a weather indicator driven by color. No automatic forecast.

A reliable reproduction uses this sequence: Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No weather API, forecast, advice or scheduling.

**Model-specific diagnosis:** The sky selector chooses between fixed two-item predefined lists; no live weather measurement, forecast, recommendation or automatic schedule. Native change redraws plan, summary names chosen synthetic state. No actual travel/event/weather safety guidance or external service.
