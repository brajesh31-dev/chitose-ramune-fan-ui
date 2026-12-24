# Picnic Blanket

Lay out sample picnic blanket spots and count the chosen places.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-chitose-ramune-picnic-blanket-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](../docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/chitose-ramune-picnic-blanket@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Set of selected zero-based indices 0–11; buttons fixed, pressed reflects membership. Clear empties set.

### Worked walkthrough

Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 PLACES` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Twelve labelled native buttons with aria-pressed, no redraw replacement during toggle. Text summary and position independent of color.

No real seating plan or reservation. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
