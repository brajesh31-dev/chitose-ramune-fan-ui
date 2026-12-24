# Event Countdown: usage

Calculate days between two selected sample festival dates.

## Quick walkthrough

Move event date to the sample today date.

1. Set `#event` to `2026-12-24`.

The sample should display **EVENT TODAY** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

Model: Native two date strings parsed as UTC date-only values. Difference in milliseconds /86400000 rounded; absolute count and signed summary. Invalid blanks only change summary.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `EVENT TODAY`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real clock, scheduled reminder, export.
