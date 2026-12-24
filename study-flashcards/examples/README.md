# Study Flashcards: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `study-flashcards/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Flip the first vocabulary card to its answer.

Expected: `Blue-green` at `#card`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Flip Aqua ⇒ Blue-green; Next ⇒ Citrus question; Next Folio; next disabled. Prev returns Citrus question even if last answer displayed.

Fixed named controls and visible card plus page/side summary; no timers.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No grade, adaptive learning, external content or export.
