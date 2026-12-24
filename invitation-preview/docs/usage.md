# Invitation Preview: usage

Compose and preview a fictional school festival invitation without sending it.

## Quick walkthrough

Change title, then clear place to mark preview incomplete.

1. Set `#title` to `Picnic day`.
2. Set `#place` to ``.

The sample should display **INCOMPLETE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete.

Model: Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `INCOMPLETE`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No invitation email, calendar sync, export.
