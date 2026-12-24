# Festival Banner: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `festival-banner/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Edit banner text and stripe pitch.

Expected: `30 PX STRIPES` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene.

Native fields with visible text and pitch; color may reduce contrast, manually inspect. No auto contrast or required title.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No banner publishing or exported image.
