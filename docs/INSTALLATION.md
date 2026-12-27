# Illustrated source and candidate integration

## Source gallery

Obtain an authorized source checkout and run a loopback-only static HTTP server at its root:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. Use the four chapter filters, search or standalone link; the active iframe loads the same local native document. Keep the relative source tree intact. Fixture-backed example pages need HTTP for their local scenario JSON. Production native controls do not need npm dependencies, framework build or login.

Try [Festival Photo Story](../festival-photo-story/index.html) as an existing source demonstration: move a photo identity, edit its caption and change layout, then Undo. It preserves local identities rather than making copies. Its CSS references the existing photo artwork atlas, so it is held source-only under verified v0.1.1. Its source behavior and artwork stay unchanged.

## Historical edition and verified v0.1.1

Historical v0.1.0 used neutral geometric artwork and HTML. Preserve existing release/package versions and assets. Verified v0.1.1 instead contains audited original JS/CSS, reviewed existing declaration files, code-focused docs/license and metadata; no markup, all artwork including neutral SVG replacement, examples or held runtime. The other 24 eligible controls plus umbrella passed exact source review and are published on GitHub.

Public npm staging, login, polling and submission remain deferred. Download a verified GitHub release archive, check its digest and install its exact path in a clean consumer with lifecycle scripts disabled and offline operation:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the exact release file from the [verified inventory](STAGING-INVENTORY.md). With appropriate GitHub Packages authentication, install the umbrella:

    npm install @brajesh31-dev/chitose-ramune-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Each eligible component guide contains its verified install command. Public npm submissions are deferred.

## Host-owned native document

Existing components use document-level IIFE scripts. They do not expose framework component factories, runtime JavaScript constructors, CustomEvent detail APIs or multi-instance lifecycle hooks. Read actual source markup and selector/type/fixture contracts, and supply compatible native inputs and output IDs in independently authored host markup. Run script after required elements exist, isolate styles and avoid duplicate IDs. An independent document/iframe matches the existing source workflow.

A strict candidate package does not include a runnable illustrated page or substitute artwork. Host markup and appropriately licensed art are required. An isolated consumer test can use separate authorized source HTML/art fixtures, but JS/CSS must come from the exact installed paths and byte provenance must match approved original code. Never count source fallback as installed-library verification.

## Troubleshooting

- Gallery missing: inspect local server root, relative chapter/JS/CSS/image paths.
- Example cannot load: use loopback HTTP and correct relative JSON fixture.
- Native input not responding: check required ID, execution order and native input/change event semantics.
- Candidate art/HTML absent: intentional, host presentation must be supplied separately.
- If GitHub Packages is inaccessible, use an exact reviewed release archive or authorized source. Public npm submission remains deferred.

All picnic, classroom and festival records are fictional, not real food, dietary, weather, safety or school advice. Do not enter personal details or confidential records. See [testing](TESTING.md), [architecture](ARCHITECTURE.md), [packages](PACKAGES.md) and [privacy](PRIVACY.md).
