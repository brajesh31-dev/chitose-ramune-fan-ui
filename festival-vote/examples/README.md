# Festival Vote: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `festival-vote/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Vote for two choices and undo the most recent one.

Expected: `1 VOTES` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Vote Photo wall, Craft table ⇒ two; Undo ⇒ one Photo wall, Craft zero. Undo again ⇒ zero and disabled. Repeated votes allowed.

Named vote buttons, text count beside meters and total summary; not private or authenticated ballot.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real voting, external submission or export.
