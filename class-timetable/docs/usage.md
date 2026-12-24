# Class Timetable: usage

Add sample festival activities to a shared day and flag overlapping time windows.

## Quick walkthrough

Add the default activity window and count its conflict with Welcome.

1. Activate `#add`.

The sample should display **1 OVERLAPS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add default: one overlap. Remove Welcome: zero. Add reversed range: rejection, no change. Add exact next start equal previous end: no conflict.

Model: Array contains Welcome 09:00–10:30. Add trims name and requires start/end with end>start. Derived sort by start and pairwise strict overlap count; adjacent windows do not conflict.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 OVERLAPS`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real calendar, invites, reminders, export.
