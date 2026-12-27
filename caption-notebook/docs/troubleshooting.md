# Caption Notebook: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Save the prefilled caption for Gate.

Expected result: `#summary` contains `1 CAPTIONED`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/caption-notebook.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The verified v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** Use explicit Export captions; inspect captions.json, which can be {} if nothing saved and contains stored title keys and literal caption values. Do not include real private photos or notes.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=caption-notebook node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select and text field; saved rows distinguish caption from draft; count is saved keys, not edited drafts.

A reliable reproduction uses this sequence: Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. captions.json object mapping photo names to strings; no remote gallery.

**Model-specific diagnosis:** Selecting another photo has no change listener and does not load its stored caption into input. Save reads current selected key and trimmed nonblank text, overwrites existing value without reordering key. Blank save silently does nothing (cannot remove a caption). Export remains enabled on empty Map and serializes {} to captions.json; otherwise object maps existing photo keys to strings with two-space indent/trailing newline. No image or remote gallery.
