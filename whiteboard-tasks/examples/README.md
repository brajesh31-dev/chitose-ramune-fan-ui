# Whiteboard Tasks: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `whiteboard-tasks/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add and complete the prefilled Arrange photos task.

Expected: `1/1 COMPLETE` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0.

Named buttons include task text, dynamic redraw may lose focus. Status shown as completion count and row text.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real classroom work tracking, personal data or export.
