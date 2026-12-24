# Photo Print Sort: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Mark Picnic as favorite and show favorites only.

Expected result: `#summary` contains `1 PRINTS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/photo-print-sort.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=photo-print-sort node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Favorite buttons expose aria-pressed, checkbox and sort native labels; redraw replaces row buttons and may affect focus. Count reflects visible, not total.

A reliable reproduction uses this sequence: Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, real photo library or image editing.
