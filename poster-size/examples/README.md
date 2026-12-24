# Poster Size: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `poster-size/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Set the width to 30 while retaining the sample height.

Expected: `900 SQUARE UNITS` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio.

Native ranges support arrows; summary reports area, not actual print size. Verify text and bars independently.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No printing service, actual units or export.
