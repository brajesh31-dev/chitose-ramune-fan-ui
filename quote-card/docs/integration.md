# Quote Card: embedding

After cloning the collection, serve its root over local HTTP and open `quote-card/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="quote-card/index.html" title="Quote Card interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./quote-card --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-quote-card-0.1.0.tgz
```

For the separately verified v0.1.1 original JS/CSS + vetted existing type declarations edition, see [installation](../../docs/INSTALLATION.md). The exact approved artifact is public on GitHub Packages; authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-quote-card@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and assets; preserve its relative paths. The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately verified v0.1.1 code-only artifact, individually audited and exactly verified, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The verified component package subpaths are script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./quote-card`, `./quote-card/style.css`, `./quote-card/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. GitHub Packages v0.1.1 is verified; no public npm submission has occurred. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Text projected into quote, native alignment sets CSS textAlign and size sets fontSize. Summary text length counts JS UTF-16 units.

Serve the repository via loopback HTTP; open `quote-card/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5 CHARACTERS`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves the full standalone layout. For the verified v0.1.1 artifact, resolve the original browser script and stylesheet via package subpaths and serve alongside your same-origin host markup. Existing examples/fixtures remain source documentation. Vetted existing type-only declarations describe selectors through `./types` (umbrella `./quote-card/types`), not a runtime class or mount helper. No official dialogue, publishing or export.
