# Photo Icon Match: usage

Match pairs of sample festival symbols with keyboard-accessible memory cards.

## Quick walkthrough

Reveal the fixed Sun pair.

1. Activate `[aria-label="Card 1"]`.
2. Activate `[aria-label="Card 5"]`.

The sample should display **1/3 MATCHES · 1 MOVES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

Model: Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/3 MATCHES · 1 MOVES`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No scoring service, audio or export.
