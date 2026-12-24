# Presentation Layout: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `presentation-layout/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Choose stacked classroom presentation layout.

Expected: `STACKED LAYOUT` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select title ⇒ content hidden; select stacked ⇒ visible. Edit title and observe heading, clear title allowed.

Native select and input; hidden content correctly not visible; heading text separate from layout summary.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No slideshow export, publishing or online content.
