# Class Timetable: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `class-timetable/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add the default activity window and count its conflict with Welcome.

Expected: `1 OVERLAPS` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add default: one overlap. Remove Welcome: zero. Add reversed range: rejection, no change. Add exact next start equal previous end: no conflict.

Native labelled time inputs and named Remove buttons; summary is pair count, not number of problematic activities. Validation status persists until changed.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real calendar, invites, reminders, export.
