# Caption Notebook: embedding

After cloning the collection, serve its root over local HTTP and open `caption-notebook/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="caption-notebook/index.html" title="Caption Notebook interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./caption-notebook --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-caption-notebook-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-caption-notebook@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

Serve the repository via loopback HTTP; open `caption-notebook/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `1 CAPTIONED`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-caption-notebook`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. captions.json object mapping photo names to strings; no remote gallery.
