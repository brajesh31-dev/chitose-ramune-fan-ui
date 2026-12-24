# Photo Print Sort: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `photo-print-sort/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Mark Picnic as favorite and show favorites only.

Expected: `1 PRINTS` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

Favorite buttons expose aria-pressed, checkbox and sort native labels; redraw replaces row buttons and may affect focus. Count reflects visible, not total.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, real photo library or image editing.
