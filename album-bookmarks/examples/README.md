# Album Bookmarks: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `album-bookmarks/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add page eight twice to prove uniqueness.

Expected: `1 BOOKMARKS` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add page 8 twice ⇒ one. Add page 2 ⇒ rows 2 then 8. Page 41 invalid, remains two. Remove 8 ⇒ one.

Native numeric input and named Remove page buttons; summary counts unique pages. Export may include empty array.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. album-bookmarks.json sorted integer array, no remote book service.
