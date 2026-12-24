# Festival Photo Story: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `festival-photo-story/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Move Picnic blanket to the first frame, save a new caption, then switch strip layout.

Expected: `4 UNIQUE PRINTS · STRIP` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.
