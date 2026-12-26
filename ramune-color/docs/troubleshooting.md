# Ramune Color: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Recolor the imaginary bottle and replace its label.

Expected result: `#summary` contains `#FFDB60`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/ramune-color.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=ramune-color node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color and label inputs; text hex supplements hue. SVG label may overflow for long strings; use short sample text.

A reliable reproduction uses this sequence: Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No drink recipe, brand asset, export.

**Model-specific diagnosis:** Bottle SVG redraw creates one generic path, label rectangle and text; color summary reflects bottle fill, label value renders literal and may be blank. No image export or real drink recipe, chemical/material composition, dietary or preparation guidance. The original decorative model has fixed label rectangle/text contrast, but arbitrary fill does not certify accessibility.
