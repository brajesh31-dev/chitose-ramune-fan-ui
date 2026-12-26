# Event Countdown: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Move event date to the sample today date.

Expected result: `#summary` contains `EVENT TODAY`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/event-countdown.webp` exists in the illustrated source checkout; this asset belongs to illustrated source. The proposed v0.1.1 code-only preview intentionally omits HTML and all artwork, including neutral replacements; test actual JS/CSS in compatible authorized markup rather than expecting an illustrated standalone scene.

**No export?** This panel has no file download action; use the observable local state, not an expected export. Never enter sensitive data.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=event-countdown node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native date inputs, visible count and textual direction; no ticking or announcements. Browser locale date presentation may differ.

A reliable reproduction uses this sequence: Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real clock, scheduled reminder, export.

**Model-specific diagnosis:** Both date inputs are user-chosen fictional dates; Today is not computed from device current date, and no timer runs. Date-only strings parsed via Date.parse, day difference rounded, absolute magnitude shown with signed summary. Blank date sets INVALID and leaves prior numeric count unchanged. No actual calendar, reminder or schedule.
