# Frequently asked integration and state questions

Is it official? No. Do examples need accounts? No. Do they need a server? Fixture-backed examples need same-origin HTTP, standalone HTML can open locally. Does refresh preserve data? No; current document state resets. Historical v0.1.0 used neutral SVG placeholders; strict v0.1.1 contains no artwork. Why can a result remain invalid? Check the specific control state below.

## Festival Photo Story

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Practice:** Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

**Accessible behavior:** Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

**Boundary:** festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Read the [source guide](../festival-photo-story/README.md), [fixture](../festival-photo-story/examples/scenario.json) and [interaction test](../festival-photo-story/tests/interaction.cjs).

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

## Lunch Portions

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

**Practice:** Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

**Accessible behavior:** Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

**Boundary:** No nutrition, catering order or export. Read the [source guide](../lunch-portions/README.md), [fixture](../lunch-portions/examples/scenario.json) and [interaction test](../lunch-portions/tests/interaction.cjs).

## Study Flashcards

Three fixed [prompt,answer] pairs, index 0–2 and flip flag. Prev/Next reset flip false, disabled at ends.

**Practice:** Flip Aqua ⇒ Blue-green; Next ⇒ Citrus question; Next Folio; next disabled. Prev returns Citrus question even if last answer displayed.

**Accessible behavior:** Fixed named controls and visible card plus page/side summary; no timers.

**Boundary:** No grade, adaptive learning, external content or export. Read the [source guide](../study-flashcards/README.md), [fixture](../study-flashcards/examples/scenario.json) and [interaction test](../study-flashcards/tests/interaction.cjs).

## Classroom Booklist

Four fixed fictional book names; Set of completed original indices. Hide filters display, not completion. Clear empties Set.

**Practice:** Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows.

**Accessible behavior:** Native checkboxes with book accessible names; redraw can lose focus after toggle. Completion summary counts full list.

**Boundary:** No real student record, reading advice or export. Read the [source guide](../classroom-booklist/README.md), [fixture](../classroom-booklist/examples/scenario.json) and [interaction test](../classroom-booklist/tests/interaction.cjs).

## Festival Vote

Three fixed options and counts; each vote increments option and records its index in history. Undo decrements latest vote only, disabled when history empty. Meter max is largest count or 1.

**Practice:** Vote Photo wall, Craft table ⇒ two; Undo ⇒ one Photo wall, Craft zero. Undo again ⇒ zero and disabled. Repeated votes allowed.

**Accessible behavior:** Named vote buttons, text count beside meters and total summary; not private or authenticated ballot.

**Boundary:** No real voting, external submission or export. Read the [source guide](../festival-vote/README.md), [fixture](../festival-vote/examples/scenario.json) and [interaction test](../festival-vote/tests/interaction.cjs).

## Invitation Preview

Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

**Practice:** Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete.

**Accessible behavior:** Native labeled inputs and textual readiness; incomplete preview may still show partial data. No action sends it.

**Boundary:** No invitation email, calendar sync, export. Read the [source guide](../invitation-preview/README.md), [fixture](../invitation-preview/examples/scenario.json) and [interaction test](../invitation-preview/tests/interaction.cjs).


## Why is Festival Photo Story missing from proposed original-code package scope?

It remains in the complete illustrated source gallery, with working captions and undo, but the existing CSS relies on a source artwork atlas for frame images. Verified v0.1.1 contains no HTML or artwork; 24 other controls plus umbrella are verified in the GitHub registry. Historical neutral-art/HTML v0.1.0 remains unchanged. Public npm submission remains deferred.
