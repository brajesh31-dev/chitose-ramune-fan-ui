# Canteen Queue: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Issue one number and serve the first queued order.

Expected result: `#summary` contains `2 WAITING`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/canteen-queue.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=canteen-queue node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Fixed action buttons and text order; queue rows not interactive. Disabled controls protect empty operations.

A reliable reproduction uses this sequence: Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real orders, payment, queue service or export.

**Model-specific diagnosis:** Issue increments unique next ID even after Undo; Serve shifts earliest waiting and saves served ID; Undo re-adds most recently served ID to front. No undo of issue/reset, no actual order/food preparation/payment or persistent queue. Serve/Undo disabled endpoints represent current state.
