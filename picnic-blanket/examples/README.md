# Picnic Blanket: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `picnic-blanket/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Mark the second picnic blanket spot.

Expected: `1 PLACES` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero.

Twelve labelled native buttons with aria-pressed, no redraw replacement during toggle. Text summary and position independent of color.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real seating plan or reservation.
