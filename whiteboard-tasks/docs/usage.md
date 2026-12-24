# Whiteboard Tasks: usage

Add original sample class tasks, move them to complete and delete entries.

## Quick walkthrough

Add and complete the prefilled Arrange photos task.

1. Activate `#add`.
2. Activate `#board .card button:first-of-type`.

The sample should display **1/1 COMPLETE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0.

Model: Array tasks {n,done}; add trimmed nonempty exact unique name; Toggle mutates flag; Remove splice by index.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/1 COMPLETE`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real classroom work tracking, personal data or export.
