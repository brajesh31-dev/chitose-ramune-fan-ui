# Festival Banner: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Edit banner text and stripe pitch.

Expected result: `#summary` contains `30 PX STRIPES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/festival-banner.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=festival-banner node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native fields with visible text and pitch; color may reduce contrast, manually inspect. No auto contrast or required title.

A reliable reproduction uses this sequence: Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No banner publishing or exported image.

**Model-specific diagnosis:** Alternate light and chosen color bands each use current pitch pixels; full repeating cycle 2*pitch. Text uses literal textContent and empty title is valid. Summary describes stripe pitch, not contrast or physical banner dimensions; variable color can reduce contrast and needs manual review. No SVG, print dispatch or real festival service.
