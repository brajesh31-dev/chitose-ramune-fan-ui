# Performance and practical verification

The production UI has no runtime dependencies. Inspect the network panel and confirm only local HTML/CSS/JS, illustration and example JSON. Measure page load on the same device and viewport before/after changes. Image decode, scroll width and console errors are checked in automated tests. Avoid unsupported claims about large-scale data, accessibility or benchmark grades. Keep images compressed and distinct; retain crop alignment and relative paths for neutral packaging.

## Festival Photo Story

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Practice:** Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

**Accessible behavior:** Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

**Boundary:** festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Read the [source guide](../festival-photo-story/README.md), [fixture](../festival-photo-story/examples/scenario.json) and [interaction test](../festival-photo-story/tests/interaction.cjs).

## Poster Size

Two native ranges width/height map to width percent w/40 and CSS aspect ratio w/h. Summary is arithmetic area in fictional square units.

**Practice:** Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio.

**Accessible behavior:** Native ranges support arrows; summary reports area, not actual print size. Verify text and bars independently.

**Boundary:** No printing service, actual units or export. Read the [source guide](../poster-size/README.md), [fixture](../poster-size/examples/scenario.json) and [interaction test](../poster-size/tests/interaction.cjs).

## Lunch Portions

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

**Practice:** Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

**Accessible behavior:** Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

**Boundary:** No nutrition, catering order or export. Read the [source guide](../lunch-portions/README.md), [fixture](../lunch-portions/examples/scenario.json) and [interaction test](../lunch-portions/tests/interaction.cjs).

## Weather Schedule

Fixed object maps Sunny, Cloudy, Rainy to two activity strings each. Selection changes derived rows only.

**Practice:** Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

**Accessible behavior:** Native select and textual plan name, not a weather indicator driven by color. No automatic forecast.

**Boundary:** No weather API, forecast, advice or scheduling. Read the [source guide](../weather-schedule/README.md), [fixture](../weather-schedule/examples/scenario.json) and [interaction test](../weather-schedule/tests/interaction.cjs).

## Whiteboard Tasks

Array tasks {n,done}; add trimmed nonempty exact unique name; Toggle mutates flag; Remove splice by index.

**Practice:** Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0.

**Accessible behavior:** Named buttons include task text, dynamic redraw may lose focus. Status shown as completion count and row text.

**Boundary:** No real classroom work tracking, personal data or export. Read the [source guide](../whiteboard-tasks/README.md), [fixture](../whiteboard-tasks/examples/scenario.json) and [interaction test](../whiteboard-tasks/tests/interaction.cjs).

## Photo Icon Match

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

**Practice:** Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

**Accessible behavior:** Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

**Boundary:** No scoring service, audio or export. Read the [source guide](../photo-icon-match/README.md), [fixture](../photo-icon-match/examples/scenario.json) and [interaction test](../photo-icon-match/tests/interaction.cjs).

## Invitation Preview

Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

**Practice:** Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete.

**Accessible behavior:** Native labeled inputs and textual readiness; incomplete preview may still show partial data. No action sends it.

**Boundary:** No invitation email, calendar sync, export. Read the [source guide](../invitation-preview/README.md), [fixture](../invitation-preview/examples/scenario.json) and [interaction test](../invitation-preview/tests/interaction.cjs).
