# Picnic Packing: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `picnic-packing/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Check Blanket in the sample packing list.

Expected: `1/4 PACKED` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero.

Wrapping labels activate checkboxes with click/Space, meter and textual count. Fixed four examples are not full list.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real travel/purchase, export.
