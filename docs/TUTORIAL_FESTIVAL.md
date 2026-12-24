# Festival magazine workshop

This local tutorial uses actual independent models, not a shared database. Open each panel separately and follow the sequence; compare source fixture and tests. Reload before changing assumptions. Explicit exports are local metadata only. Use neutral code-only edition for distributing original software.

## Festival Photo Story

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Practice:** Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

**Accessible behavior:** Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

**Boundary:** festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Read the [source guide](../festival-photo-story/README.md), [fixture](../festival-photo-story/examples/scenario.json) and [interaction test](../festival-photo-story/tests/interaction.cjs).

## Photo Print Sort

Four static title/time records with stable original indices; a Set contains favorite IDs. Sorting derives a fresh array; filter affects visible rows only.

**Practice:** Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

**Accessible behavior:** Favorite buttons expose aria-pressed, checkbox and sort native labels; redraw replaces row buttons and may affect focus. Count reflects visible, not total.

**Boundary:** No export, real photo library or image editing. Read the [source guide](../photo-print-sort/README.md), [fixture](../photo-print-sort/examples/scenario.json) and [interaction test](../photo-print-sort/tests/interaction.cjs).

## Class Timetable

Array contains Welcome 09:00–10:30. Add trims name and requires start/end with end>start. Derived sort by start and pairwise strict overlap count; adjacent windows do not conflict.

**Practice:** Add default: one overlap. Remove Welcome: zero. Add reversed range: rejection, no change. Add exact next start equal previous end: no conflict.

**Accessible behavior:** Native labelled time inputs and named Remove buttons; summary is pair count, not number of problematic activities. Validation status persists until changed.

**Boundary:** No real calendar, invites, reminders, export. Read the [source guide](../class-timetable/README.md), [fixture](../class-timetable/examples/scenario.json) and [interaction test](../class-timetable/tests/interaction.cjs).

## Event Countdown

Native two date strings parsed as UTC date-only values. Difference in milliseconds /86400000 rounded; absolute count and signed summary. Invalid blanks only change summary.

**Practice:** Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

**Accessible behavior:** Native date inputs, visible count and textual direction; no ticking or announcements. Browser locale date presentation may differ.

**Boundary:** No real clock, scheduled reminder, export. Read the [source guide](../event-countdown/README.md), [fixture](../event-countdown/examples/scenario.json) and [interaction test](../event-countdown/tests/interaction.cjs).

## Poster Size

Two native ranges width/height map to width percent w/40 and CSS aspect ratio w/h. Summary is arithmetic area in fictional square units.

**Practice:** Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio.

**Accessible behavior:** Native ranges support arrows; summary reports area, not actual print size. Verify text and bars independently.

**Boundary:** No printing service, actual units or export. Read the [source guide](../poster-size/README.md), [fixture](../poster-size/examples/scenario.json) and [interaction test](../poster-size/tests/interaction.cjs).

## Festival Banner

Text and color native inputs, pitch range; preview text via textContent and repeating linear gradient with first/second bands of equal pitch.

**Practice:** Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene.

**Accessible behavior:** Native fields with visible text and pitch; color may reduce contrast, manually inspect. No auto contrast or required title.

**Boundary:** No banner publishing or exported image. Read the [source guide](../festival-banner/README.md), [fixture](../festival-banner/examples/scenario.json) and [interaction test](../festival-banner/tests/interaction.cjs).

## Caption Notebook

Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

**Practice:** Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

**Accessible behavior:** Native select and text field; saved rows distinguish caption from draft; count is saved keys, not edited drafts.

**Boundary:** captions.json object mapping photo names to strings; no remote gallery. Read the [source guide](../caption-notebook/README.md), [fixture](../caption-notebook/examples/scenario.json) and [interaction test](../caption-notebook/tests/interaction.cjs).
