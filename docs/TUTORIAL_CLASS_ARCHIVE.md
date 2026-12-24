# Classroom and archive workshop

This local tutorial uses actual independent models, not a shared database. Open each panel separately and follow the sequence; compare source fixture and tests. Reload before changing assumptions. Explicit exports are local metadata only. Use neutral code-only edition for distributing original software.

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

## Quote Card

Text projected into quote, native alignment sets CSS textAlign and size sets fontSize. Summary text length counts JS UTF-16 units.

**Practice:** Enter Hello ⇒ 5 characters; choose center; size changes typography. Empty gives zero; emoji may count as multiple units.

**Accessible behavior:** Native textarea/select/range; summary and visual text; no contrast guarantee with host override.

**Boundary:** No official dialogue, publishing or export. Read the [source guide](../quote-card/README.md), [fixture](../quote-card/examples/scenario.json) and [interaction test](../quote-card/tests/interaction.cjs).

## Whiteboard Tasks

Array tasks {n,done}; add trimmed nonempty exact unique name; Toggle mutates flag; Remove splice by index.

**Practice:** Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0.

**Accessible behavior:** Named buttons include task text, dynamic redraw may lose focus. Status shown as completion count and row text.

**Boundary:** No real classroom work tracking, personal data or export. Read the [source guide](../whiteboard-tasks/README.md), [fixture](../whiteboard-tasks/examples/scenario.json) and [interaction test](../whiteboard-tasks/tests/interaction.cjs).

## Club Practice Time

Integer count 1–20, minutes 1–120, breaks 0–30; count×minutes+(count−1)×break; blank breaks currently coerces zero. Invalid dash.

**Practice:** Initial 95; count 3 ⇒70. Count 1 ⇒ no breaks. Zero count invalid; restore. Fraction rejected.

**Accessible behavior:** Native labelled numbers, visible status and result; this is arithmetic not actual athletic prescription.

**Boundary:** No coaching, health advice, scheduling, export. Read the [source guide](../club-practice-time/README.md), [fixture](../club-practice-time/examples/scenario.json) and [interaction test](../club-practice-time/tests/interaction.cjs).

## Presentation Layout

Native title and layout options, CSS data-layout drives layout. title hides content, stacked/split show; title text safely reflected.

**Practice:** Select title ⇒ content hidden; select stacked ⇒ visible. Edit title and observe heading, clear title allowed.

**Accessible behavior:** Native select and input; hidden content correctly not visible; heading text separate from layout summary.

**Boundary:** No slideshow export, publishing or online content. Read the [source guide](../presentation-layout/README.md), [fixture](../presentation-layout/examples/scenario.json) and [interaction test](../presentation-layout/tests/interaction.cjs).

## Citrus Tile Pattern

12 numeric color indices 0–2, three color palette values. Click cycles; mirror checkbox applies same next value to reflected column within row. Reset zeros all.

**Practice:** Default mirror enabled; click Tile 1 color 1 ⇒ tiles 1 and 4 color 2, count 2. Disable mirror and cycle single tile; reset.

**Accessible behavior:** Named buttons encode position and color number, focus restored after redraw. Text count means nonzero indices.

**Boundary:** No physical tile construction or export. Read the [source guide](../citrus-tile-pattern/README.md), [fixture](../citrus-tile-pattern/examples/scenario.json) and [interaction test](../citrus-tile-pattern/tests/interaction.cjs).

## Photo Icon Match

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

**Practice:** Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

**Accessible behavior:** Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

**Boundary:** No scoring service, audio or export. Read the [source guide](../photo-icon-match/README.md), [fixture](../photo-icon-match/examples/scenario.json) and [interaction test](../photo-icon-match/tests/interaction.cjs).

## School Route Diagram

Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

**Practice:** Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines.

**Accessible behavior:** Native selector; textual route and visual stroke difference so color not sole cue. No actual route geometry.

**Boundary:** No navigation, maps, safety guidance or export. Read the [source guide](../school-route-diagram/README.md), [fixture](../school-route-diagram/examples/scenario.json) and [interaction test](../school-route-diagram/tests/interaction.cjs).

## Album Bookmarks

Set integers 1–40, Add validates integer and range; display and export ascending. Remove deletes exact number.

**Practice:** Add page 8 twice ⇒ one. Add page 2 ⇒ rows 2 then 8. Page 41 invalid, remains two. Remove 8 ⇒ one.

**Accessible behavior:** Native numeric input and named Remove page buttons; summary counts unique pages. Export may include empty array.

**Boundary:** album-bookmarks.json sorted integer array, no remote book service. Read the [source guide](../album-bookmarks/README.md), [fixture](../album-bookmarks/examples/scenario.json) and [interaction test](../album-bookmarks/tests/interaction.cjs).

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
