# Canteen Queue: usage

Manage sample canteen order numbers with first-in serving and undo.

## Quick walkthrough

Issue one number and serve the first queued order.

1. Activate `#next`.
2. Activate `#serve`.

The sample should display **2 WAITING** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs.

Model: Waiting array initial [101,102], next ID 103 increments monotonically, served stack. Serve shifts front, Undo unshifts most recent served number.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 WAITING`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real orders, payment, queue service or export.
