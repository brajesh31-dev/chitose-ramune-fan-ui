# Class Timetable: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add the default activity window and count its conflict with Welcome.

Expected result: `#summary` contains `1 OVERLAPS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/class-timetable.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=class-timetable node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native labelled time inputs and named Remove buttons; summary is pair count, not number of problematic activities. Validation status persists until changed.

A reliable reproduction uses this sequence: Add default: one overlap. Remove Welcome: zero. Add reversed range: rejection, no change. Add exact next start equal previous end: no conflict.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real calendar, invites, reminders, export.

**Model-specific diagnosis:** Duplicate names/windows are allowed; same-day intervals overlap if each starts before the other ends. Summary counts unordered overlapping pairs, not unique conflicting activities. Removal targets current captured object while duplicate names can create identical accessible Remove labels. Invalid empty/reversed window returns with status, and later valid edits/removals do not clear prior status; compare actual rows/count. No real appointment booking.
