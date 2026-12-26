# Festival Photo Story

Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional school festival only.

Install an existing historical illustrated local source archive (not the new v0.1.1 preview): `npm install --offline ./brajesh31-dev-chitose-ramune-festival-photo-story-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

This chapter is held source-only from the new v0.1.1 original-code-only preview. The exact stylesheet hardcodes existing fan-inspired photo artwork and JS crops that sprite; preserve source art and historical v0.1.0 records unchanged. Do not strip or recreate artwork to evade the boundary. No new v0.1.1 registry install command; public npm submission is deferred.

See [collection installation](../docs/INSTALLATION.md) for actual registry authentication and evidence.

## Component model and actual behavior

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

### Source-specific state boundary

Selection and any successful move/save/layout/undo redraw set the caption field to stored caption for selected photo, so unsaved typing can be discarded. Only explicit Save trims and stores nonblank caption; empty save rejects without snapshot. Same-frame move no-op; accepted caption/move/layout snapshot order,captions,layout but not selected photo. Export reads stored caption array, not unsaved field, and writes festival-photo-story.json (layout, ordered prints photo/caption), not image bytes. Hardcoded art URL holds this chapter source-only.

### Worked walkthrough

Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `4 UNIQUE PRINTS · STRIP` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
