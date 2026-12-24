# Photo Print Sort: embedding

After cloning the collection, serve its root over local HTTP and open `photo-print-sort/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="photo-print-sort/index.html" title="Photo Print Sort interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./photo-print-sort --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-photo-print-sort-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-photo-print-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four static title/time records with stable original indices; a Set contains favorite IDs. Sorting derives a fresh array; filter affects visible rows only.

Serve the repository via loopback HTTP; open `photo-print-sort/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `1 PRINTS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-photo-print-sort`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No export, real photo library or image editing.
