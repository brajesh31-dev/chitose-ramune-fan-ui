# Picnic Packing: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Check Blanket in the sample packing list.

Expected result: `#summary` contains `1/4 PACKED`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/picnic-packing.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The verified v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=picnic-packing node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Wrapping labels activate checkboxes with click/Space, meter and textual count. Fixed four examples are not full list.

A reliable reproduction uses this sequence: Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real travel/purchase, export.

**Model-specific diagnosis:** Four stable generated checkboxes update on native change; progress value count out of max4 and summary agree. Reset unchecks existing checkboxes; no export/saved history. This is not a real itinerary, travel packing safety plan or equipment guarantee.
