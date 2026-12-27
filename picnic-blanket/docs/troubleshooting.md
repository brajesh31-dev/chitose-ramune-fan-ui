# Picnic Blanket: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Mark the second picnic blanket spot.

Expected result: `#summary` contains `1 PLACES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/picnic-blanket.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The verified v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=picnic-blanket node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Twelve labelled native buttons with aria-pressed, no redraw replacement during toggle. Text summary and position independent of color.

A reliable reproduction uses this sequence: Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real seating plan or reservation.

**Model-specific diagnosis:** Twelve stable native buttons toggle individual Set membership; same button toggles off. Clear empties Set and resets pressed states; no undo or real seating assignment. Summary counts selected spots, not guests or physical blanket dimensions.
