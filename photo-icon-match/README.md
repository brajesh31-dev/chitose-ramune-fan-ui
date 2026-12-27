# Photo Icon Match

Match pairs of sample festival symbols with keyboard-accessible memory cards.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-chitose-ramune-photo-icon-match-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The verified v0.1.1 original-code GitHub Packages installation command, following [authentication](../docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/chitose-ramune-photo-icon-match@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately verified v0.1.1 code-only artifact, individually audited and exactly verified, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The verified component package subpaths are script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./photo-icon-match`, `./photo-icon-match/style.css`, `./photo-icon-match/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. GitHub Packages v0.1.1 is verified; no public npm submission has occurred.

## Component model and actual behavior

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

### Worked walkthrough

Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1/3 MATCHES · 1 MOVES` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

No scoring service, audio or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
