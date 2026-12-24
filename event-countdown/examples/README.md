# Event Countdown: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `event-countdown/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Move event date to the sample today date.

Expected: `EVENT TODAY` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

Native date inputs, visible count and textual direction; no ticking or announcements. Browser locale date presentation may differ.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real clock, scheduled reminder, export.
