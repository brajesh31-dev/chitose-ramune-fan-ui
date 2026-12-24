# Invitation Preview: embedding

After cloning the collection, serve its root over local HTTP and open `invitation-preview/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="invitation-preview/index.html" title="Invitation Preview interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./invitation-preview --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-invitation-preview-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/chitose-ramune-invitation-preview@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

Serve the repository via loopback HTTP; open `invitation-preview/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `INCOMPLETE`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-invitation-preview`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No invitation email, calendar sync, export.
