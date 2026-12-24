# School Route Diagram: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `school-route-diagram/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Choose the picnic path on the imaginary diagram.

Expected: `Gate → Picnic → Stage` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines.

Native selector; textual route and visual stroke difference so color not sole cue. No actual route geometry.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No navigation, maps, safety guidance or export.
