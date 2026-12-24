# Festival Vote: usage

Tally sample anonymous local votes for original festival options, with undo and no external submissions.

## Quick walkthrough

Vote for two choices and undo the most recent one.

1. Activate `#choices button:first-child`.
2. Activate `#choices button:last-child`.
3. Activate `#undo`.

The sample should display **1 VOTES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Vote Photo wall, Craft table ⇒ two; Undo ⇒ one Photo wall, Craft zero. Undo again ⇒ zero and disabled. Repeated votes allowed.

Model: Three fixed options and counts; each vote increments option and records its index in history. Undo decrements latest vote only, disabled when history empty. Meter max is largest count or 1.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 VOTES`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real voting, external submission or export.
