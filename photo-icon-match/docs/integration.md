# Photo Icon Match: embedding

After cloning the collection, serve its root over local HTTP and open `photo-icon-match/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="photo-icon-match/index.html" title="Photo Icon Match interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./photo-icon-match --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-photo-icon-match-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-photo-icon-match@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

Serve the repository via loopback HTTP; open `photo-icon-match/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `1/3 MATCHES · 1 MOVES`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-photo-icon-match`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No scoring service, audio or export.
