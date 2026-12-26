# Event Countdown

Calculate days between two selected sample festival dates.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing historical illustrated local source archive (not the new v0.1.1 preview): `npm install --offline ./brajesh31-dev-chitose-ramune-event-countdown-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, software notices and package metadata. It omits HTML, all artwork, neutral SVG replacements, examples and named fixtures. Supply compatible authorized native markup; these declarations do not create runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/chitose-ramune-event-countdown@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not evidence of current v0.1.1 publication. Public npm submission is deferred.

See [collection installation](../docs/INSTALLATION.md) for actual registry authentication and evidence.

## Component model and actual behavior

Native two date strings parsed as UTC date-only values. Difference in milliseconds /86400000 rounded; absolute count and signed summary. Invalid blanks only change summary.

### Source-specific state boundary

Both date inputs are user-chosen fictional dates; Today is not computed from device current date, and no timer runs. Date-only strings parsed via Date.parse, day difference rounded, absolute magnitude shown with signed summary. Blank date sets INVALID and leaves prior numeric count unchanged. No actual calendar, reminder or schedule.

### Worked walkthrough

Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `EVENT TODAY` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native date inputs, visible count and textual direction; no ticking or announcements. Browser locale date presentation may differ.

No real clock, scheduled reminder, export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
