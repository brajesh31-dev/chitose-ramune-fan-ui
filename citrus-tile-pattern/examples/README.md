# Citrus Tile Pattern: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `citrus-tile-pattern/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Color one tile and its horizontally mirrored counterpart.

Expected: `2 COLORED` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Default mirror enabled; click Tile 1 color 1 ⇒ tiles 1 and 4 color 2, count 2. Disable mirror and cycle single tile; reset.

Named buttons encode position and color number, focus restored after redraw. Text count means nonzero indices.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No physical tile construction or export.
