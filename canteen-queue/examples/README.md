# Canteen Queue: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `canteen-queue/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Issue one number and serve the first queued order.

Expected: `2 WAITING` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs.

Fixed action buttons and text order; queue rows not interactive. Disabled controls protect empty operations.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real orders, payment, queue service or export.
