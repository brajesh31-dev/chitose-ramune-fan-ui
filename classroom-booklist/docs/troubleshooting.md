# Classroom Booklist: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Mark Summer Sky read and hide completed items.

Expected result: `#summary` contains `1/4 READ`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/classroom-booklist.webp` exists in the illustrated source checkout; the proposed exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=classroom-booklist node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native checkboxes with book accessible names; redraw can lose focus after toggle. Completion summary counts full list.

A reliable reproduction uses this sequence: Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real student record, reading advice or export.
