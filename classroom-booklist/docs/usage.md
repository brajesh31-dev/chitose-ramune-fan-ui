# Classroom Booklist: usage

Track sample classroom books still to read, with independent completion and filtering.

## Quick walkthrough

Mark Summer Sky read and hide completed items.

1. Activate `[aria-label="Summer Sky"]`.
2. Activate `#hide`.

The sample should display **1/4 READ** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows.

Model: Four fixed fictional book names; Set of completed original indices. Hide filters display, not completion. Clear empties Set.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 READ`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real student record, reading advice or export.
