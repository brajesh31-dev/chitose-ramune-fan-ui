# Lunch Portions: embedding

After cloning the collection, serve its root over local HTTP and open `lunch-portions/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="lunch-portions/index.html" title="Lunch Portions interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./lunch-portions --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-lunch-portions-0.1.0.tgz
```

## Separate software-only v0.1.1 preview

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, software notices and package metadata. It omits HTML, all artwork, neutral SVG replacements, examples and named fixtures. Supply compatible authorized native markup; these declarations do not create runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/chitose-ramune-lunch-portions@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not evidence of current v0.1.1 publication. Public npm submission is deferred.

See [collection installation](../../docs/INSTALLATION.md) for actual registry authentication and artifact evidence.

For illustrated source, HTML/CSS/JS are sibling files; keep original relative asset paths intact. This does not describe the separate software-only payload. The immediately invoked script binds compatible native DOM, not a framework class, custom element or custom event API; declarations describe native references only. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

Serve the repository via loopback HTTP; open `lunch-portions/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#result` for `24 portions`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-lunch-portions`. Keep original source illustrations at existing paths. The proposed v0.1.1 payload omits all HTML and artwork; use authorized compatible consumer markup and actual source-native event semantics. No nutrition, catering order or export.
