# Chitose Is in the Ramune Bottle — Citrus Summer Magazine

![Original illustrated summer festival school magazine cover](art/diary-cover.webp)

**25 independent interactive controls · 26 original fan-inspired WebPs · native controls · no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/chitose-ramune-fan-ui/) · [GitHub source](https://github.com/brajesh31-dev/chitose-ramune-fan-ui) · [GitHub Releases](https://github.com/brajesh31-dev/chitose-ramune-fan-ui/releases)

An unofficial, peaceful collection of school festival, picnic, classroom and paper archive interactions inspired by *Chitose Is in the Ramune Bottle*. Sunlight on aqua-tinted glass, cobalt ink, lemon accents and cream paper give each independent panel the feeling of a printed summer magazine. Original generated fan-inspired illustrations accompany real HTML, CSS and JavaScript models rather than replacing functionality. The source does not use official frames or logos; no affiliation or endorsement is claimed. All fictional records are local, with no real schools, students, locations, or services involved.

## Contents

- [Experience the gallery](#experience-the-gallery)
- [Quick start and packages](#quick-start-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and source architecture](#embedding-and-source-architecture)
- [Verification](#verification)
- [Design and accessibility](#design-and-accessibility)
- [Security and release](#security-and-release)
- [Original-code consumer boundary](#original-code-consumer-boundary)
- [Documentation](#documentation)

## Experience the gallery

![Four illustrated festival photo prints](festival-photo-story/assets/festival-photo-story.webp)

The hero **Festival Photo Story** is a working illustrated magazine collage. Four independent photo slots can move into any frame without discarding an identity. Select Picnic blanket, move it to the first frame, write a caption and save. Switch the arrangement from grid to strip. Undo restores the previous layout, leaving the earlier caption edit intact. Continue undoing to traverse the earlier states; selected identity is separate from the snapshot. Four readable frame captions and the live summary keep the order accessible without relying on the portraits. An explicit JSON download exports layout and caption metadata, not any images. The local example reproduces a multi-step interaction and verifies its actual result.

Use the gallery's four chapter buttons to focus on Festival, Picnic, Classroom or Archive. Search looks through the titles and descriptions. Select a card's Try chapter button to open an actual preview in the iframe, or Open standalone for separate full-page use. The gallery's matching count is about visible cards, not changes to the underlying source or component state.

Each illustration is an original, separately generated fan-inspired composition, used for the scene and the hero photo strip. The magazine metaphor connects decorative context with actual student-life controls without recreating official story scenes, assigning real school records or making external transactions.

## Quick start and packages

```sh
git clone https://github.com/brajesh31-dev/chitose-ramune-fan-ui.git
cd chitose-ramune-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ in a browser. Standalone pages also launch directly from a local folder. The independent fixture-driven iframe examples require an HTTP origin because they fetch local scenario JSON. To repeat, press Reload panel and wait for Ready before Run sample.

### Source and distribution editions

The existing 25-control illustrated source gallery uses 26 original fan-inspired WebPs; private source manifests describe the complete chapter/fixture layout. An illustrated full-source local archive is not an original-code-only registry package.

Historical v0.1.0 used the earlier neutral geometry and HTML archive design. Preserve historical release/package versions and existing source/art. The verified v0.1.1 is a narrower verified original-code-only scope: reviewed original JS/CSS runtime, audited existing type-only declarations, approved code-focused docs/license and necessary metadata; no HTML, source/neutral artwork, replacement SVGs or examples.

**Festival Photo Story remains source-only** because its CSS relies on the existing illustrated photo atlas. The other 24 controls plus one umbrella passed exact original-code review. The source gallery remains all 25 controls. Do not replace its art to circumvent the candidate hold.

Public npm staging, registry polling, login and submission remain deferred. All 25 new GitHub Packages v0.1.1 versions are verified. Download an exact reviewed GitHub release archive and install its actual file offline:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the exact downloaded archive path; verify its checksum against the release attachment before installation. Read [installation](docs/INSTALLATION.md) and [package editions](docs/PACKAGES.md).

## Component catalog

Each item below has its own illustrated source, exact example, state guide and historical archive context. The sample outcome is part of its existing fixture. Verified v0.1.1 GitHub Packages installation commands are in the eligible component guides; Festival Photo Story is source-only.

### Festival

#### Festival Photo Story

<img src="festival-photo-story/assets/festival-photo-story.webp" alt="Original fan-inspired Festival Photo Story scene" width="220">

Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits. Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects. Expected executable result: **4 UNIQUE PRINTS · STRIP**. festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.

[Standalone](festival-photo-story/index.html) · [Guide](festival-photo-story/README.md) · [Example](festival-photo-story/examples/index.html) · [Data contract](festival-photo-story/docs/data-contract.md)

**Source-only (held): artwork CSS atlas dependency.**

#### Photo Print Sort

<img src="photo-print-sort/assets/photo-print-sort.webp" alt="Original fan-inspired Photo Print Sort scene" width="220">

Arrange sample festival photo prints by title, time or favorite status. Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it. Expected executable result: **1 PRINTS**. No export, real photo library or image editing.

[Standalone](photo-print-sort/index.html) · [Guide](photo-print-sort/README.md) · [Example](photo-print-sort/examples/index.html) · [Data contract](photo-print-sort/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-photo-print-sort@0.1.1` (verified GitHub Packages).

#### Class Timetable

<img src="class-timetable/assets/class-timetable.webp" alt="Original fan-inspired Class Timetable scene" width="220">

Add sample festival activities to a shared day and flag overlapping time windows. Add default: one overlap. Remove Welcome: zero. Add reversed range: rejection, no change. Add exact next start equal previous end: no conflict. Expected executable result: **1 OVERLAPS**. No real calendar, invites, reminders, export.

[Standalone](class-timetable/index.html) · [Guide](class-timetable/README.md) · [Example](class-timetable/examples/index.html) · [Data contract](class-timetable/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-class-timetable@0.1.1` (verified GitHub Packages).

#### Event Countdown

<img src="event-countdown/assets/event-countdown.webp" alt="Original fan-inspired Event Countdown scene" width="220">

Calculate days between two selected sample festival dates. Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary. Expected executable result: **EVENT TODAY**. No real clock, scheduled reminder, export.

[Standalone](event-countdown/index.html) · [Guide](event-countdown/README.md) · [Example](event-countdown/examples/index.html) · [Data contract](event-countdown/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-event-countdown@0.1.1` (verified GitHub Packages).

#### Poster Size

<img src="poster-size/assets/poster-size.webp" alt="Original fan-inspired Poster Size scene" width="220">

Preview the area and ratio of a sample festival poster. Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio. Expected executable result: **900 SQUARE UNITS**. No printing service, actual units or export.

[Standalone](poster-size/index.html) · [Guide](poster-size/README.md) · [Example](poster-size/examples/index.html) · [Data contract](poster-size/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-poster-size@0.1.1` (verified GitHub Packages).

#### Festival Banner

<img src="festival-banner/assets/festival-banner.webp" alt="Original fan-inspired Festival Banner scene" width="220">

Customize festival banner title, stripe color and stripe pitch in a live graphic preview. Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene. Expected executable result: **30 PX STRIPES**. No banner publishing or exported image.

[Standalone](festival-banner/index.html) · [Guide](festival-banner/README.md) · [Example](festival-banner/examples/index.html) · [Data contract](festival-banner/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-festival-banner@0.1.1` (verified GitHub Packages).

#### Caption Notebook

<img src="caption-notebook/assets/caption-notebook.webp" alt="Original fan-inspired Caption Notebook scene" width="220">

Edit sample captions for three photos and download the original caption collection. Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op. Expected executable result: **1 CAPTIONED**. captions.json object mapping photo names to strings; no remote gallery.

[Standalone](caption-notebook/index.html) · [Guide](caption-notebook/README.md) · [Example](caption-notebook/examples/index.html) · [Data contract](caption-notebook/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-caption-notebook@0.1.1` (verified GitHub Packages).

### Picnic

#### Picnic Blanket

<img src="picnic-blanket/assets/picnic-blanket.webp" alt="Original fan-inspired Picnic Blanket scene" width="220">

Lay out sample picnic blanket spots and count the chosen places. Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero. Expected executable result: **1 PLACES**. No real seating plan or reservation.

[Standalone](picnic-blanket/index.html) · [Guide](picnic-blanket/README.md) · [Example](picnic-blanket/examples/index.html) · [Data contract](picnic-blanket/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-picnic-blanket@0.1.1` (verified GitHub Packages).

#### Lunch Portions

<img src="lunch-portions/assets/lunch-portions.webp" alt="Original fan-inspired Lunch Portions scene" width="220">

Calculate sample spare picnic portions from individual servings, guests and extra portions. Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected. Expected executable result: **24 portions**. No nutrition, catering order or export.

[Standalone](lunch-portions/index.html) · [Guide](lunch-portions/README.md) · [Example](lunch-portions/examples/index.html) · [Data contract](lunch-portions/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-lunch-portions@0.1.1` (verified GitHub Packages).

#### Canteen Queue

<img src="canteen-queue/assets/canteen-queue.webp" alt="Original fan-inspired Canteen Queue scene" width="220">

Manage sample canteen order numbers with first-in serving and undo. Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs. Expected executable result: **2 WAITING**. No real orders, payment, queue service or export.

[Standalone](canteen-queue/index.html) · [Guide](canteen-queue/README.md) · [Example](canteen-queue/examples/index.html) · [Data contract](canteen-queue/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-canteen-queue@0.1.1` (verified GitHub Packages).

#### Ramune Color

<img src="ramune-color/assets/ramune-color.webp" alt="Original fan-inspired Ramune Color scene" width="220">

Change the decorative color and label of an imaginary soda bottle graphic. Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered. Expected executable result: **#FFDB60**. No drink recipe, brand asset, export.

[Standalone](ramune-color/index.html) · [Guide](ramune-color/README.md) · [Example](ramune-color/examples/index.html) · [Data contract](ramune-color/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-ramune-color@0.1.1` (verified GitHub Packages).

#### Picnic Packing

<img src="picnic-packing/assets/picnic-packing.webp" alt="Original fan-inspired Picnic Packing scene" width="220">

Check sample picnic equipment, track item progress and reset. Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero. Expected executable result: **1/4 PACKED**. No real travel/purchase, export.

[Standalone](picnic-packing/index.html) · [Guide](picnic-packing/README.md) · [Example](picnic-packing/examples/index.html) · [Data contract](picnic-packing/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-picnic-packing@0.1.1` (verified GitHub Packages).

#### Weather Schedule

<img src="weather-schedule/assets/weather-schedule.webp" alt="Original fan-inspired Weather Schedule scene" width="220">

Choose an imaginary weather scenario and see alternate sample festival activity cards. Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows. Expected executable result: **RAINY PLAN**. No weather API, forecast, advice or scheduling.

[Standalone](weather-schedule/index.html) · [Guide](weather-schedule/README.md) · [Example](weather-schedule/examples/index.html) · [Data contract](weather-schedule/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-weather-schedule@0.1.1` (verified GitHub Packages).

### Classroom

#### Study Flashcards

<img src="study-flashcards/assets/study-flashcards.webp" alt="Original fan-inspired Study Flashcards scene" width="220">

Review original sample vocabulary flashcards, flip the answer and move through the deck. Flip Aqua ⇒ Blue-green; Next ⇒ Citrus question; Next Folio; next disabled. Prev returns Citrus question even if last answer displayed. Expected executable result: **Blue-green**. No grade, adaptive learning, external content or export.

[Standalone](study-flashcards/index.html) · [Guide](study-flashcards/README.md) · [Example](study-flashcards/examples/index.html) · [Data contract](study-flashcards/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-study-flashcards@0.1.1` (verified GitHub Packages).

#### Classroom Booklist

<img src="classroom-booklist/assets/classroom-booklist.webp" alt="Original fan-inspired Classroom Booklist scene" width="220">

Track sample classroom books still to read, with independent completion and filtering. Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows. Expected executable result: **1/4 READ**. No real student record, reading advice or export.

[Standalone](classroom-booklist/index.html) · [Guide](classroom-booklist/README.md) · [Example](classroom-booklist/examples/index.html) · [Data contract](classroom-booklist/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-classroom-booklist@0.1.1` (verified GitHub Packages).

#### Quote Card

<img src="quote-card/assets/quote-card.webp" alt="Original fan-inspired Quote Card scene" width="220">

Set original text, visual alignment and font size for a sample magazine quote card. Enter Hello ⇒ 5 characters; choose center; size changes typography. Empty gives zero; emoji may count as multiple units. Expected executable result: **5 CHARACTERS**. No official dialogue, publishing or export.

[Standalone](quote-card/index.html) · [Guide](quote-card/README.md) · [Example](quote-card/examples/index.html) · [Data contract](quote-card/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-quote-card@0.1.1` (verified GitHub Packages).

#### Whiteboard Tasks

<img src="whiteboard-tasks/assets/whiteboard-tasks.webp" alt="Original fan-inspired Whiteboard Tasks scene" width="220">

Add original sample class tasks, move them to complete and delete entries. Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0. Expected executable result: **1/1 COMPLETE**. No real classroom work tracking, personal data or export.

[Standalone](whiteboard-tasks/index.html) · [Guide](whiteboard-tasks/README.md) · [Example](whiteboard-tasks/examples/index.html) · [Data contract](whiteboard-tasks/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-whiteboard-tasks@0.1.1` (verified GitHub Packages).

#### Club Practice Time

<img src="club-practice-time/assets/club-practice-time.webp" alt="Original fan-inspired Club Practice Time scene" width="220">

Calculate sample club activity minutes across sessions and breaks. Initial 95; count 3 ⇒70. Count 1 ⇒ no breaks. Zero count invalid; restore. Fraction rejected. Expected executable result: **70 minutes**. No coaching, health advice, scheduling, export.

[Standalone](club-practice-time/index.html) · [Guide](club-practice-time/README.md) · [Example](club-practice-time/examples/index.html) · [Data contract](club-practice-time/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-club-practice-time@0.1.1` (verified GitHub Packages).

#### Presentation Layout

<img src="presentation-layout/assets/presentation-layout.webp" alt="Original fan-inspired Presentation Layout scene" width="220">

Switch sample classroom presentation between split, title and stacked layouts. Select title ⇒ content hidden; select stacked ⇒ visible. Edit title and observe heading, clear title allowed. Expected executable result: **STACKED LAYOUT**. No slideshow export, publishing or online content.

[Standalone](presentation-layout/index.html) · [Guide](presentation-layout/README.md) · [Example](presentation-layout/examples/index.html) · [Data contract](presentation-layout/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-presentation-layout@0.1.1` (verified GitHub Packages).

### Archive

#### Citrus Tile Pattern

<img src="citrus-tile-pattern/assets/citrus-tile-pattern.webp" alt="Original fan-inspired Citrus Tile Pattern scene" width="220">

Cycle decorative citrus colors in a symmetric grid pattern. Default mirror enabled; click Tile 1 color 1 ⇒ tiles 1 and 4 color 2, count 2. Disable mirror and cycle single tile; reset. Expected executable result: **2 COLORED**. No physical tile construction or export.

[Standalone](citrus-tile-pattern/index.html) · [Guide](citrus-tile-pattern/README.md) · [Example](citrus-tile-pattern/examples/index.html) · [Data contract](citrus-tile-pattern/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-citrus-tile-pattern@0.1.1` (verified GitHub Packages).

#### Photo Icon Match

<img src="photo-icon-match/assets/photo-icon-match.webp" alt="Original fan-inspired Photo Icon Match scene" width="220">

Match pairs of sample festival symbols with keyboard-accessible memory cards. Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero. Expected executable result: **1/3 MATCHES · 1 MOVES**. No scoring service, audio or export.

[Standalone](photo-icon-match/index.html) · [Guide](photo-icon-match/README.md) · [Example](photo-icon-match/examples/index.html) · [Data contract](photo-icon-match/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-photo-icon-match@0.1.1` (verified GitHub Packages).

#### School Route Diagram

<img src="school-route-diagram/assets/school-route-diagram.webp" alt="Original fan-inspired School Route Diagram scene" width="220">

Select an imaginary festival walking route and highlight its decorative map segments, not real navigation. Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines. Expected executable result: **Gate → Picnic → Stage**. No navigation, maps, safety guidance or export.

[Standalone](school-route-diagram/index.html) · [Guide](school-route-diagram/README.md) · [Example](school-route-diagram/examples/index.html) · [Data contract](school-route-diagram/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-school-route-diagram@0.1.1` (verified GitHub Packages).

#### Album Bookmarks

<img src="album-bookmarks/assets/album-bookmarks.webp" alt="Original fan-inspired Album Bookmarks scene" width="220">

Bookmark sample album pages without duplicates and export the sorted page list. Add page 8 twice ⇒ one. Add page 2 ⇒ rows 2 then 8. Page 41 invalid, remains two. Remove 8 ⇒ one. Expected executable result: **1 BOOKMARKS**. album-bookmarks.json sorted integer array, no remote book service.

[Standalone](album-bookmarks/index.html) · [Guide](album-bookmarks/README.md) · [Example](album-bookmarks/examples/index.html) · [Data contract](album-bookmarks/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-album-bookmarks@0.1.1` (verified GitHub Packages).

#### Festival Vote

<img src="festival-vote/assets/festival-vote.webp" alt="Original fan-inspired Festival Vote scene" width="220">

Tally sample anonymous local votes for original festival options, with undo and no external submissions. Vote Photo wall, Craft table ⇒ two; Undo ⇒ one Photo wall, Craft zero. Undo again ⇒ zero and disabled. Repeated votes allowed. Expected executable result: **1 VOTES**. No real voting, external submission or export.

[Standalone](festival-vote/index.html) · [Guide](festival-vote/README.md) · [Example](festival-vote/examples/index.html) · [Data contract](festival-vote/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-festival-vote@0.1.1` (verified GitHub Packages).

#### Invitation Preview

<img src="invitation-preview/assets/invitation-preview.webp" alt="Original fan-inspired Invitation Preview scene" width="220">

Compose and preview a fictional school festival invitation without sending it. Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete. Expected executable result: **INCOMPLETE**. No invitation email, calendar sync, export.

[Standalone](invitation-preview/index.html) · [Guide](invitation-preview/README.md) · [Example](invitation-preview/examples/index.html) · [Data contract](invitation-preview/docs/data-contract.md)

Verified GitHub preview: `@brajesh31-dev/chitose-ramune-invitation-preview@0.1.1` (verified GitHub Packages).

## Embedding and source architecture

Keep every component's HTML, CSS, JavaScript and asset folder together. Its script is a closure designed around the companion DOM, not an exported framework constructor. The component.json, controls and output JSON, TypeScript selector declaration, design tokens, independent browser test and fixture describe stable entrypoints. The root catalog lists all components.

```html
<iframe src="festival-photo-story/index.html" title="Festival photo story editor"></iframe>
```
For the interactive example host, ensure same-origin static serving and preserve the relative path to scenario.json. Do not import all component scripts into one DOM or attempt to use the same identifiers for unrelated widgets. The example dispatches native events to its actual iframe document and compares the selected output. The root gallery handles preview selection and sizing, but component instances never share state.

## Verification

```sh
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to the installed module path if needed
npm test
npm run test:security
npm run test:browser
npm run test:examples
npm run test:pack
```
The gated browser suite runs each independent component and gallery at 930, 390 and 320 CSS pixels, including reduced motion. Each example checks its own scenario at all three widths. Historical neutral-edition tests validated the prior archive layout. Verified v0.1.1 requires original JS/CSS/declaration provenance, archive digests and real installed consumer outcomes with separate authorized fixtures. Actual npm staging and submission remain deferred. Read [testing](docs/TESTING.md) before extending the gates. A built Pages artifact is separately checked; the artifact has only runtime and examples, no installed development dependencies.

## Design and accessibility

The visual system is a warm, approachable school magazine with aqua glass, cobalt type and pale yellow festival accents. Use local CSS tokens as a starting point and preserve native labels, focus outlines, state text and visible disabled boundaries. For layout changes, test actual rendered controls on narrow screens and verify no horizontal overflow. The illustrated context is decorative; meaningful selection, counts, invalid status and exported metadata must remain usable without it. These checks are not complete accessibility certification.

## Security and release

All 25 component scripts run in the current browser document. There is no analytics, external API, payment, sign-in, real vote submission or invitation sending. Some controls provide a user-initiated local JSON download. Do not enter personal data or real school records. See [security](SECURITY.md), [privacy](docs/PRIVACY.md) and [threat model](docs/THREAT_MODEL.md). Development-only Playwright is locked and audited; read-only security checks do not create independent update branches.

Source and historical neutral-edition tests are separate from the verified strict v0.1.1 edition. The old stage/publisher scripts belong to v0.1.0; do not invoke them for v0.1.1. Pages, candidate archive and verified package/release publication are distinct. Actual npm staging, registry polling and submissions remain deferred. The 25 new GitHub package versions and named releases are verified; public npm remains deferred.

The [MIT license](LICENSE) covers original software only; fan-inspired art and series references are not relicensed. Underlying anime rights remain with their respective owners.

## Original-code consumer boundary

The current native scripts are document-level IIFEs, not framework exports or custom-element factories. Existing type files describe actual selectors, fixture action and expected output; they do not define runtime CustomEvent APIs or an import constructor. Keep required DOM IDs unique and use independent documents/iframes as the existing isolation model. Hosts must supply compatible native markup and licensed assets for any future approved code-only use.

Festival Photo Story's CSS uses an existing artwork atlas to map photo identity to selected frame. Its underlying order, caption, layout and undo behavior remains in the illustrated source. It is excluded from the verified strict edition due to its asset coupling, not removed or simplified.

```mermaid
flowchart LR
  A[Gallery search and chapter filters] --> B[Local iframe]
  A --> C[Standalone component document]
  B --> D[Native inputs and buttons]
  C --> D
  D --> E[Fictional local model]
  E --> F[Text, layout, CSS or SVG feedback]
  E --> G[Authored local download]
  H[Source WebP artwork] --> B
  H --> I[Photo Story CSS atlas]
  I --> F
```

The verified JS/CSS-only edition lacks HTML, source and neutral imagery, gallery and examples. Compatible independently authorized source markup/art can be test-only fixtures outside a future local package. Installed consumer verification must compare actual loaded JS/CSS paths and response bytes with approved original source, preserve audited existing declaration bytes, and assert native outcomes. Fail on source-runtime fallback. Historical neutral-edition and source gallery tests do not substitute for this stricter artifact verification. All models remain fictional, including food portions, weather schedule, classroom, route and event planning. They provide no real dietary, health, weather prediction, unsafe activity or external service advice.

## Documentation

- [Design handbook](DESIGN.md) · [color and theme](docs/THEME_CUSTOMIZATION.md) · [accessibility](docs/ACCESSIBILITY.md)
- [Architecture](docs/ARCHITECTURE.md) · [examples](docs/EXAMPLES.md) · [festival workshop](docs/TUTORIAL_FESTIVAL.md) · [picnic workshop](docs/TUTORIAL_PICNIC.md) · [classroom and archive workshop](docs/TUTORIAL_CLASS_ARCHIVE.md)
- [Performance](docs/PERFORMANCE.md) · [testing](docs/TESTING.md) · [troubleshooting](docs/TROUBLESHOOTING.md) · [FAQ](docs/FAQ.md)
- [Contribution](CONTRIBUTING.md) · [maintainers](docs/MAINTAINERS.md) · [security](SECURITY.md) · [release](docs/RELEASE.md) · [support](SUPPORT.md) · [changelog](CHANGELOG.md) · [conduct](CODE_OF_CONDUCT.md)

## Original-code archive preparation

The source audit verifies 24 eligible original JS/CSS controls and existing type-only declaration files; Festival Photo Story stays source-only in the new edition because its CSS refers to artwork. All 75 deterministic archive variants including umbrella packages passed independent offline installation, 432 original source/type byte comparisons and 651 installed export resolutions. See [audit roster](tools/source-audit.json), [package editions](docs/PACKAGES.md) and [release](docs/RELEASE.md). All 25 illustrated source controls remain unchanged. Public npm submissions are deferred; historical v0.1.0 remains preserved.

## Verified v0.1.1 distribution

The [distribution inventory](docs/STAGING-INVENTORY.md) records 25 new public GitHub package versions, 25 named releases and all 75 matching release attachments. The 50 public npm scope archives are prepared offline, not submitted. All 26 earlier v0.1.0 package versions remain intact. The Pages deployment passed. After an initial HTTP 404, the final deployed sitemap, all 51 canonical routes and robots.txt returned HTTP 200.

With authorized GitHub Packages authentication, the verified umbrella install command is:

    npm install @brajesh31-dev/chitose-ramune-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
