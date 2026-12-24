# Club Practice Time: usage

Calculate sample club activity minutes across sessions and breaks.

## Quick walkthrough

Reduce sample session count to three.

1. Set `#count` to `3`.

The sample should display **70 minutes** at `#result`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial 95; count 3 ⇒70. Count 1 ⇒ no breaks. Zero count invalid; restore. Fraction rejected.

Model: Integer count 1–20, minutes 1–120, breaks 0–30; count×minutes+(count−1)×break; blank breaks currently coerces zero. Invalid dash.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `70 minutes`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No coaching, health advice, scheduling, export.
