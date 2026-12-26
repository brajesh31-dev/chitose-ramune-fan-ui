# Photo Print Sort: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Mark Picnic as favorite and show favorites only.

Expected result: `#summary` contains `1 PRINTS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/photo-print-sort.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=photo-print-sort node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Favorite buttons expose aria-pressed, checkbox and sort native labels; redraw replaces row buttons and may affect focus. Count reflects visible, not total.

A reliable reproduction uses this sequence: Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, real photo library or image editing.

**Model-specific diagnosis:** Favorite membership follows stable original record index through sort/filter. Time order is original array order (not recalculated time comparator); Title sorts localeCompare, Favorites sorts favorite flag with equal ties in original order. All select/checkbox handlers use native input. When Only is checked, unfavoriting last visible item removes its button and can lose focus. No real photo library, actual file sort or export.
