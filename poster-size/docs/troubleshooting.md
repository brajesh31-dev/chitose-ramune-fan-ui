# Poster Size: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set the width to 30 while retaining the sample height.

Expected result: `#summary` contains `900 SQUARE UNITS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/poster-size.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=poster-size node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native ranges support arrows; summary reports area, not actual print size. Verify text and bars independently.

A reliable reproduction uses this sequence: Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No printing service, actual units or export.

**Model-specific diagnosis:** Width is percentage w/40 of container and aspect ratio is CSS w/h; area is arithmetic width×height model units, not measured DOM surface, printer or actual output dimensions. Changing height changes preview ratio, not width percentage. No file export or printer integration.
