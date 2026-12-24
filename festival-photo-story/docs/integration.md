# Festival Photo Story: embedding

After cloning the collection, serve its root over local HTTP and open `festival-photo-story/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="festival-photo-story/index.html" title="Festival Photo Story interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./festival-photo-story --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-festival-photo-story-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-festival-photo-story@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

Serve the repository via loopback HTTP; open `festival-photo-story/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `4 UNIQUE PRINTS · STRIP`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-festival-photo-story`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.
