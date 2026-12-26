# School Route Diagram: embedding

After cloning the collection, serve its root over local HTTP and open `school-route-diagram/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="school-route-diagram/index.html" title="School Route Diagram interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./school-route-diagram --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-school-route-diagram-0.1.0.tgz
```

For the separately proposed v0.1.1 original JS/CSS + vetted existing type declarations edition, see [installation](../../docs/INSTALLATION.md). Only after individual eligibility and the exact approved artifact is verified published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-school-route-diagram@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and assets; preserve its relative paths. The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately proposed v0.1.1 code-only artifact, subject to individual audit and exact verification, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The component package subpaths are planned as script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./school-route-diagram`, `./school-route-diagram/style.css`, `./school-route-diagram/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. No public npm submission or new publication is claimed. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

Serve the repository via loopback HTTP; open `school-route-diagram/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `Gate → Picnic → Stage`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves the full standalone layout. For the proposed v0.1.1 artifact, resolve the original browser script and stylesheet via package subpaths and serve alongside your same-origin host markup. Existing examples/fixtures remain source documentation. Vetted existing type-only declarations describe selectors through `./types` (umbrella `./school-route-diagram/types`), not a runtime class or mount helper. No navigation, maps, safety guidance or export.
