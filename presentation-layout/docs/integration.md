# Presentation Layout: embedding

After cloning the collection, serve its root over local HTTP and open `presentation-layout/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="presentation-layout/index.html" title="Presentation Layout interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./presentation-layout --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-presentation-layout-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-presentation-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Native title and layout options, CSS data-layout drives layout. title hides content, stacked/split show; title text safely reflected.

Serve the repository via loopback HTTP; open `presentation-layout/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `STACKED LAYOUT`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-presentation-layout`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No slideshow export, publishing or online content.
