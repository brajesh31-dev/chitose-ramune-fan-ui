# Picnic Packing

Check sample picnic equipment, track item progress and reset.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-chitose-ramune-picnic-packing-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](../docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/chitose-ramune-picnic-packing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Four generated native checkboxes and progress meter; count derives from checked DOM state. Reset clears all.

### Worked walkthrough

Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1/4 PACKED` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Wrapping labels activate checkboxes with click/Space, meter and textual count. Fixed four examples are not full list.

No real travel/purchase, export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
