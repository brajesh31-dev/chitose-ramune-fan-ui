# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to installed module path if needed
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=festival-photo-story`. Contract tests can also be run directly with `node --test festival-photo-story/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## Gate definitions and evidence

| Gate | Scope | Expected evidence |
| --- | --- | --- |
| Static contract | 25 components, control/output IDs, files, typed selectors, fixtures | 25 passing cases, no missing assets |
| Original browser | 25 standalone panels + gallery at three widths | 78 actual interaction/viewport cases |
| Example browser | independent iframe example for each panel, three widths | 75 verified fixture cases |
| Source package | each of 25 + umbrella, clean temporary install/cache | 26 explicit offline archive installs |
| Historical neutral staging | earlier neutral SVG/HTML design | v0.1.0 evidence only, not candidate |
| Proposed code-only consumer | exact installed JS/CSS bytes and paths; separate fixture markup | pending, 24 eligible candidates plus umbrella |
| Built Pages examples | explicit 205-file runtime/example artifact | 75 actual cases and 205 exact source bytes |

These counts describe the implemented suite, not a claim that future runs cannot fail. Source and code-only production runtimes have zero npm dependencies. The browser development runtime is version/integrity locked and audited independently. Advisory audit and managed browser downloads require access to their official services. If an installer fails, record the failure, do not claim managed CI success based only on an already-installed local browser.

## Targeted defect reproduction

1. Start with a fresh local server and initial state.
2. Reproduce on the relevant standalone panel rather than only a gallery preview.
3. For a fixture failure, inspect actual selectors and state values; the fixture drives native button events and bubbling input/change. Confirm expected values match independently verified behavior.
4. Use TEST_ONLY to restrict browser testing while debugging, then run all cases when finished.
5. For failure in archive installs, use clean cache and explicit offline flags; check actual included files and package private guard, not just npm exit code.

The board test checks real swap, portrait offset, shape and Undo. The fixture test checks duplicate rejection and sort. The station test checks duplicate station rejection. The note test checks JSON contents. The memory game checks pair, moves and reset. These examples show why a screenshot is insufficient: test transitions, derived state and rejected actions.

## Confirm the Pages artifact

The builder creates an explicit 205-file artifact: root gallery runtime, cover and catalog, and eight runtime/example paths per component. The example suite can be pointed at the assembled directory, checking actual path resolution without depending on files omitted from the artifact. After publication, require successful verify/deploy jobs at the exact main commit, then compare live asset bytes. No release or package delivery claim before verification.

For manual accessibility review see [accessibility](ACCESSIBILITY.md); for issue handling see [triage runbook](TRIAGE_RUNBOOK.md).

## Worked regression walkthrough

Suppose collage swap duplicates a print. Select Picnic blanket and move to first frame. Inspect four rendered prints; first caption is A picnic together. Verify uniqueness count and crop offset. Switch Strip then Undo layout and Undo move; Grid and initial order return. If test fails, review selection identity and order permutation, not just visual image. Do not weaken the assertion.

For fixture conflict, add initial North Club twice at same date. Count stays one. Add South Club on earlier date; row sorts to first. Duplicate name at a different date is allowed. Compare accepted rows and visible status before altering fixture expectation. Queue duplicate rejection differs: name unique only while queued, may be added again after completion.

A stale selector can fail after Role Tally or Highlight Arrangement regenerates rows. Start clean, locate actual named button or known initial grid position, and verify disabled states. Observe whether focus is preserved; a working click test does not imply perfect keyboard operation. Test actual chronological or adjacent order as well as count.

## Package archive evidence

The offline gates use fresh temporary directories, explicit offline configuration, no lifecycle scripts, and validate installed files. Inspect archive names and content rather than relying on working local node_modules. The historical source umbrella contains gallery and 25 chapter entrypoints; proposed code-only umbrella contains only 24 eligible original-runtime scopes and reviewed declarations/docs/license/metadata. Legacy source artifacts include CSS/JS, art, metadata, fixture, example and tests; the proposed candidate excludes markup/art/examples. Historical neutral stage included SVG replacement; verified v0.1.1 has no markup, artwork, neutral replacements or examples.

Before dispatching any publication, ensure the checked archive is the actual one being published. Compute digest bytes and compare to generated manifests. A version conflict or mismatch is not resolved by overwriting. Read [release](RELEASE.md) for exact preflight and retry boundaries.


## Deferred original-code consumer evidence

Festival Photo Story remains source-only due to the existing CSS photo atlas dependency. Future approved scope is 24 eligible original JS/CSS and vetted existing declaration files plus umbrella, approved docs/license/metadata, no markup/art/replacements/examples. Verify exact installed runtime paths and original bytes with separately authorized source fixture documents, not source fallback, and preserve the rich existing tests. Historical neutral edition tests do not prove candidate readiness. Actual npm staging/polling/submission remain deferred.

The verified installed individual and umbrella tests passed 144 browser cases (72 per mode). See [distribution inventory](STAGING-INVENTORY.md).
