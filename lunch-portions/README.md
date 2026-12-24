# Lunch Portions

Calculate sample spare picnic portions from individual servings, guests and extra portions.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-chitose-ramune-lunch-portions-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](../docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/chitose-ramune-lunch-portions@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

### Worked walkthrough

Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `24 portions` at `#result`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

No nutrition, catering order or export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
