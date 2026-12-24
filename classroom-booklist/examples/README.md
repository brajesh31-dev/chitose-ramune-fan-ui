# Classroom Booklist: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `classroom-booklist/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Mark Summer Sky read and hide completed items.

Expected: `1/4 READ` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows.

Native checkboxes with book accessible names; redraw can lose focus after toggle. Completion summary counts full list.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real student record, reading advice or export.
