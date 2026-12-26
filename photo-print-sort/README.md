# Photo Print Sort

Arrange sample festival photo prints by title, time or favorite status.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing historical illustrated local source archive (not the new v0.1.1 preview): `npm install --offline ./brajesh31-dev-chitose-ramune-photo-print-sort-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, software notices and package metadata. It omits HTML, all artwork, neutral SVG replacements, examples and named fixtures. Supply compatible authorized native markup; these declarations do not create runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/chitose-ramune-photo-print-sort@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not evidence of current v0.1.1 publication. Public npm submission is deferred.

See [collection installation](../docs/INSTALLATION.md) for actual registry authentication and evidence.

## Component model and actual behavior

Four static title/time records with stable original indices; a Set contains favorite IDs. Sorting derives a fresh array; filter affects visible rows only.

### Source-specific state boundary

Favorite membership follows stable original record index through sort/filter. Time order is original array order (not recalculated time comparator); Title sorts localeCompare, Favorites sorts favorite flag with equal ties in original order. All select/checkbox handlers use native input. When Only is checked, unfavoriting last visible item removes its button and can lose focus. No real photo library, actual file sort or export.

### Worked walkthrough

Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 PRINTS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Favorite buttons expose aria-pressed, checkbox and sort native labels; redraw replaces row buttons and may affect focus. Count reflects visible, not total.

No export, real photo library or image editing. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
