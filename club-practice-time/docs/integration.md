# Club Practice Time: embedding

After cloning the collection, serve its root over local HTTP and open `club-practice-time/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="club-practice-time/index.html" title="Club Practice Time interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./club-practice-time --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-club-practice-time-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-club-practice-time@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Integer count 1–20, minutes 1–120, breaks 0–30; count×minutes+(count−1)×break; blank breaks currently coerces zero. Invalid dash.

Serve the repository via loopback HTTP; open `club-practice-time/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#result` for `70 minutes`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-club-practice-time`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No coaching, health advice, scheduling, export.
