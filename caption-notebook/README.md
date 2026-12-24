# Caption Notebook

Edit sample captions for three photos and download the original caption collection.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-chitose-ramune-caption-notebook-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](../docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/chitose-ramune-caption-notebook@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

### Worked walkthrough

Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 CAPTIONED` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native select and text field; saved rows distinguish caption from draft; count is saved keys, not edited drafts.

captions.json object mapping photo names to strings; no remote gallery. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
