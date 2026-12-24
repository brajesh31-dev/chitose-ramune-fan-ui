# Study Flashcards: usage

Review original sample vocabulary flashcards, flip the answer and move through the deck.

## Quick walkthrough

Flip the first vocabulary card to its answer.

1. Activate `#flip`.

The sample should display **Blue-green** at `#card`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Flip Aqua ⇒ Blue-green; Next ⇒ Citrus question; Next Folio; next disabled. Prev returns Citrus question even if last answer displayed.

Model: Three fixed [prompt,answer] pairs, index 0–2 and flip flag. Prev/Next reset flip false, disabled at ends.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Blue-green`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No grade, adaptive learning, external content or export.
