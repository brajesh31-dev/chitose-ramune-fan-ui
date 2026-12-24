# Caption Notebook: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `caption-notebook/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Save the prefilled caption for Gate.

Expected: `1 CAPTIONED` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

Native select and text field; saved rows distinguish caption from draft; count is saved keys, not edited drafts.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. captions.json object mapping photo names to strings; no remote gallery.
