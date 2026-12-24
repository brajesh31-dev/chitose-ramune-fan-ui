# Invitation Preview: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `invitation-preview/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Change title, then clear place to mark preview incomplete.

Expected: `INCOMPLETE` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete.

Native labeled inputs and textual readiness; incomplete preview may still show partial data. No action sends it.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No invitation email, calendar sync, export.
