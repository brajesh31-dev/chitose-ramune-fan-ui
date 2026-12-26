# Ramune Color

Change the decorative color and label of an imaginary soda bottle graphic.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing historical illustrated local source archive (not the new v0.1.1 preview): `npm install --offline ./brajesh31-dev-chitose-ramune-ramune-color-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, software notices and package metadata. It omits HTML, all artwork, neutral SVG replacements, examples and named fixtures. Supply compatible authorized native markup; these declarations do not create runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/chitose-ramune-ramune-color@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not evidence of current v0.1.1 publication. Public npm submission is deferred.

See [collection installation](../docs/INSTALLATION.md) for actual registry authentication and evidence.

## Component model and actual behavior

Color hex and label string regenerate SVG bottle path, label rectangle and text; summary uppercase hex. No state beyond input values.

### Source-specific state boundary

Bottle SVG redraw creates one generic path, label rectangle and text; color summary reflects bottle fill, label value renders literal and may be blank. No image export or real drink recipe, chemical/material composition, dietary or preparation guidance. The original decorative model has fixed label rectangle/text contrast, but arbitrary fill does not certify accessibility.

### Worked walkthrough

Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `#FFDB60` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native color and label inputs; text hex supplements hue. SVG label may overflow for long strings; use short sample text.

No drink recipe, brand asset, export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
