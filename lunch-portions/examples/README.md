# Lunch Portions: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `lunch-portions/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Change fictional guest count to ten.

Expected: `24 portions` at `#result`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No nutrition, catering order or export.
