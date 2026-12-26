# Festival Photo Story: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Move Picnic blanket to the first frame, save a new caption, then switch strip layout.

Expected result: `#summary` contains `4 UNIQUE PRINTS · STRIP`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/festival-photo-story.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. This chapter is held source-only from v0.1.1, with no new replacement artwork or code-only archive.

**No export?** Use explicit Export collage and inspect festival-photo-story.json. It contains saved captions and ordered photo labels, not image files or draft unsaved text. Do not put private records into sample data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=festival-photo-story node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

A reliable reproduction uses this sequence: Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.

**Model-specific diagnosis:** Selection and any successful move/save/layout/undo redraw set the caption field to stored caption for selected photo, so unsaved typing can be discarded. Only explicit Save trims and stores nonblank caption; empty save rejects without snapshot. Same-frame move no-op; accepted caption/move/layout snapshot order,captions,layout but not selected photo. Export reads stored caption array, not unsaved field, and writes festival-photo-story.json (layout, ordered prints photo/caption), not image bytes. Hardcoded art URL holds this chapter source-only.
