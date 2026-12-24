# Ramune Color: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `ramune-color/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Recolor the imaginary bottle and replace its label.

Expected: `#FFDB60` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

Native color and label inputs; text hex supplements hue. SVG label may overflow for long strings; use short sample text.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No drink recipe, brand asset, export.
