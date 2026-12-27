# Package editions and original-code boundaries

The existing source collection contains 25 native festival, picnic, classroom and archive controls and 26 WebP illustrations. Source manifests are private because source artwork falls outside the original-software MIT grant.

| Edition | Status | Artifact boundary |
|---|---|---|
| Illustrated source | Existing gallery / local source inspection | Full native HTML/CSS/JS, source artwork, documentation and examples. Artwork is not relicensed. |
| Historical v0.1.0 | Existing earlier release/package edition; preserve versions unchanged | Earlier neutral geometric artwork and HTML archive layout. Not evidence for verified v0.1.1. |
| Verified v0.1.1 | 25 public GitHub versions and releases verified; public npm submission deferred | 24 verified original JS/CSS runtimes, vetted existing type-only declarations, approved code-focused docs/license and required metadata. No HTML, source art, replacement SVG or examples. |
| Festival Photo Story | Source-only hold | Existing CSS uses artwork atlas for selected photo frames; removing the artwork would leave an unresolved visual dependency. Preserve illustrated source without repackaging or neutral substitute. |

The 24 eligible controls plus umbrella (25 GitHub artifacts) passed exact original-code rights/path verification. Source gallery remains 25 controls and unchanged artwork. A missing image in a code-only artifact does not justify copying source art or bundling replacement decorations.

## Source and candidate scope

Baseline source manifests include the illustrated chapter folders and examples; offline full-source archive verification is local source inspection only. The historical neutral stage/publisher used a different archive design and must not be invoked as strict v0.1.1 evidence. Existing v0.1.0 versions and assets stay immutable.

The proposed format deliberately contains only approved original JS/CSS, reviewed existing type-only declaration files, code-focused docs/license and necessary packaging metadata. Exclude all HTML, original or neutral artwork, gallery runtime, examples, held Festival Photo Story runtime and unverified content. Local decorative geometry rendered by original code is distinct from bundling SVG artwork. Keep any generated images or other outputs outside candidate archives.

## Candidate consumer verification

When separately authorized, record exact source baseline, allowlisted paths, manifest, version and archive digests. Install the exact local file in a clean consumer with scripts disabled and offline flags. Verify original runtime/declaration bytes and native actions. The host must supply compatible native markup with expected IDs and independently licensed visuals. Authorized source markup/art may serve as separate local test fixtures but must not become package payload. Compare actual loaded installed JS/CSS response paths/bytes and fail if a test falls back to source runtime. A local fixture pass on source is not a package pass.

Public npm staging, registry login/polling and submissions remain deferred. The three-scope offline variants are verified archive preparation, not public npm submissions. The GitHub versions and named releases are separately verified. Do not overwrite earlier versions, change visibility, spend funds or invoke historical publication tooling to reach the candidate result.

See [installation](INSTALLATION.md), [release](RELEASE.md), [testing](TESTING.md) and [notice](../NOTICE.md).

## Exact-source original-code preparation

The [source audit](../tools/source-audit.json) records 24 eligible original JS/CSS controls and audited existing type-only declarations. Festival Photo Story remains source-only due to its artwork CSS atlas. Run `node tools/build-ramune-code-packages.mjs --source . --output /tmp/ramune-code-only` using an empty destination then `node tools/verify-ramune-code-packages.mjs --source . --output /tmp/ramune-code-only`. All 75 archives across three offline scopes installed independently, 432 original JS/CSS/type byte comparisons and 651 export checks passed, and 153 deterministic replay files matched. No HTML, artwork, neutral SVG assets, media or example fixtures are included. Historical v0.1.0 remains unchanged; public npm submission is deferred.

See [verified distribution inventory](STAGING-INVENTORY.md) for actual GitHub publication and separate public npm readiness.
