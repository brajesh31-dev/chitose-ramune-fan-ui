# Photo Icon Match: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `photo-icon-match/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Reveal the fixed Sun pair.

Expected: `1/3 MATCHES · 1 MOVES` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No scoring service, audio or export.
