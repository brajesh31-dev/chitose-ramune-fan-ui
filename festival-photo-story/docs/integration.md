# Festival Photo Story: embedding

After cloning the collection, serve its root over local HTTP and open `festival-photo-story/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="festival-photo-story/index.html" title="Festival Photo Story interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./festival-photo-story --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-chitose-ramune-festival-photo-story-0.1.0.tgz
```

## Separate software-only v0.1.1 preview

This chapter is held source-only from the new v0.1.1 original-code-only preview. The exact stylesheet hardcodes existing fan-inspired photo artwork and JS crops that sprite; preserve source art and historical v0.1.0 records unchanged. Do not strip or recreate artwork to evade the boundary. No new v0.1.1 registry install command; public npm submission is deferred.

See [collection installation](../../docs/INSTALLATION.md) for actual registry authentication and artifact evidence.

For illustrated source, HTML/CSS/JS are sibling files; keep original relative asset paths intact. This does not describe the separate software-only payload. The immediately invoked script binds compatible native DOM, not a framework class, custom element or custom event API; declarations describe native references only. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

Serve the repository via loopback HTTP; open `festival-photo-story/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `4 UNIQUE PRINTS · STRIP`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/chitose-ramune-festival-photo-story`. Keep original source illustrations at existing paths. This chapter is held source-only for v0.1.1. festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.
