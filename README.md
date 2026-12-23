# Chitose Is in the Ramune Bottle — Unofficial Fan UI

25 independent functional photo collage, fictional festival, picnic, classroom and archive controls. Inspired by Chitose Is in the Ramune Bottle Part 2, #12 in [Anime Corner Fall 2026 week 11](https://animecorner.me/fall-2026-anime-rankings-week-11/). Original generated fan-inspired illustrations, no official assets, copied frames, script or logos, no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Wholesome local school friendship and fictional event activities; no external actions.

Open index.html via a local static server or each component independently without network. Local archive install: `npm install --offline ./component-archive.tgz`. No registry publishing.

## Components

- [Festival Photo Story](festival-photo-story/): Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits.
- [Photo Print Sort](photo-print-sort/): Arrange sample festival photo prints by title, time or favorite status.
- [Class Timetable](class-timetable/): Add sample festival activities to a shared day and flag overlapping time windows.
- [Event Countdown](event-countdown/): Calculate days between two selected sample festival dates.
- [Poster Size](poster-size/): Preview the area and ratio of a sample festival poster.
- [Festival Banner](festival-banner/): Customize festival banner title, stripe color and stripe pitch in a live graphic preview.
- [Caption Notebook](caption-notebook/): Edit sample captions for three photos and download the original caption collection.
- [Picnic Blanket](picnic-blanket/): Lay out sample picnic blanket spots and count the chosen places.
- [Lunch Portions](lunch-portions/): Calculate sample spare picnic portions from individual servings, guests and extra portions.
- [Canteen Queue](canteen-queue/): Manage sample canteen order numbers with first-in serving and undo.
- [Ramune Color](ramune-color/): Change the decorative color and label of an imaginary soda bottle graphic.
- [Picnic Packing](picnic-packing/): Check sample picnic equipment, track item progress and reset.
- [Weather Schedule](weather-schedule/): Choose an imaginary weather scenario and see alternate sample festival activity cards.
- [Study Flashcards](study-flashcards/): Review original sample vocabulary flashcards, flip the answer and move through the deck.
- [Classroom Booklist](classroom-booklist/): Track sample classroom books still to read, with independent completion and filtering.
- [Quote Card](quote-card/): Set original text, visual alignment and font size for a sample magazine quote card.
- [Whiteboard Tasks](whiteboard-tasks/): Add original sample class tasks, move them to complete and delete entries.
- [Club Practice Time](club-practice-time/): Calculate sample club activity minutes across sessions and breaks.
- [Presentation Layout](presentation-layout/): Switch sample classroom presentation between split, title and stacked layouts.
- [Citrus Tile Pattern](citrus-tile-pattern/): Cycle decorative citrus colors in a symmetric grid pattern.
- [Photo Icon Match](photo-icon-match/): Match pairs of sample festival symbols with keyboard-accessible memory cards.
- [School Route Diagram](school-route-diagram/): Select an imaginary festival walking route and highlight its decorative map segments, not real navigation.
- [Album Bookmarks](album-bookmarks/): Bookmark sample album pages without duplicates and export the sorted page list.
- [Festival Vote](festival-vote/): Tally sample anonymous local votes for original festival options, with undo and no external submissions.
- [Invitation Preview](invitation-preview/): Compose and preview a fictional school festival invitation without sending it.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.
