# Native standalone architecture

The root gallery holds an ordered catalog and iframe selection; every component owns its HTML, CSS, closure-based JS, local artwork and package manifest. No shared store. Fixture-driven examples use same-origin HTTP, native events and a strict expected selector; browser scenarios also test state, exports and real user interactions. Reuse the folder independently. Keep the native controls, output IDs and design tokens in sync with the contracts.

## Festival Photo Story

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Practice:** Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

**Accessible behavior:** Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

**Boundary:** festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Read the [source guide](../festival-photo-story/README.md), [fixture](../festival-photo-story/examples/scenario.json) and [interaction test](../festival-photo-story/tests/interaction.cjs).

## Event Countdown

Native two date strings parsed as UTC date-only values. Difference in milliseconds /86400000 rounded; absolute count and signed summary. Invalid blanks only change summary.

**Practice:** Initial six days, event 2026-12-24 gives today, event before today gives passed with absolute count. Clear a date gives INVALID while last count can remain; trust validation summary.

**Accessible behavior:** Native date inputs, visible count and textual direction; no ticking or announcements. Browser locale date presentation may differ.

**Boundary:** No real clock, scheduled reminder, export. Read the [source guide](../event-countdown/README.md), [fixture](../event-countdown/examples/scenario.json) and [interaction test](../event-countdown/tests/interaction.cjs).

## Caption Notebook

Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

**Practice:** Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

**Accessible behavior:** Native select and text field; saved rows distinguish caption from draft; count is saved keys, not edited drafts.

**Boundary:** captions.json object mapping photo names to strings; no remote gallery. Read the [source guide](../caption-notebook/README.md), [fixture](../caption-notebook/examples/scenario.json) and [interaction test](../caption-notebook/tests/interaction.cjs).

## Canteen Queue

Waiting array initial [101,102], next ID 103 increments monotonically, served stack. Serve shifts front, Undo unshifts most recent served number.

**Practice:** Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs.

**Accessible behavior:** Fixed action buttons and text order; queue rows not interactive. Disabled controls protect empty operations.

**Boundary:** No real orders, payment, queue service or export. Read the [source guide](../canteen-queue/README.md), [fixture](../canteen-queue/examples/scenario.json) and [interaction test](../canteen-queue/tests/interaction.cjs).

## Weather Schedule

Fixed object maps Sunny, Cloudy, Rainy to two activity strings each. Selection changes derived rows only.

**Practice:** Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

**Accessible behavior:** Native select and textual plan name, not a weather indicator driven by color. No automatic forecast.

**Boundary:** No weather API, forecast, advice or scheduling. Read the [source guide](../weather-schedule/README.md), [fixture](../weather-schedule/examples/scenario.json) and [interaction test](../weather-schedule/tests/interaction.cjs).

## Quote Card

Text projected into quote, native alignment sets CSS textAlign and size sets fontSize. Summary text length counts JS UTF-16 units.

**Practice:** Enter Hello ⇒ 5 characters; choose center; size changes typography. Empty gives zero; emoji may count as multiple units.

**Accessible behavior:** Native textarea/select/range; summary and visual text; no contrast guarantee with host override.

**Boundary:** No official dialogue, publishing or export. Read the [source guide](../quote-card/README.md), [fixture](../quote-card/examples/scenario.json) and [interaction test](../quote-card/tests/interaction.cjs).

## Presentation Layout

Native title and layout options, CSS data-layout drives layout. title hides content, stacked/split show; title text safely reflected.

**Practice:** Select title ⇒ content hidden; select stacked ⇒ visible. Edit title and observe heading, clear title allowed.

**Accessible behavior:** Native select and input; hidden content correctly not visible; heading text separate from layout summary.

**Boundary:** No slideshow export, publishing or online content. Read the [source guide](../presentation-layout/README.md), [fixture](../presentation-layout/examples/scenario.json) and [interaction test](../presentation-layout/tests/interaction.cjs).

## School Route Diagram

Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

**Practice:** Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines.

**Accessible behavior:** Native selector; textual route and visual stroke difference so color not sole cue. No actual route geometry.

**Boundary:** No navigation, maps, safety guidance or export. Read the [source guide](../school-route-diagram/README.md), [fixture](../school-route-diagram/examples/scenario.json) and [interaction test](../school-route-diagram/tests/interaction.cjs).

## Invitation Preview

Native title/date/place, text projections to output; completeness requires trimmed title/place and nonempty date. No saved list or send.

**Practice:** Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete.

**Accessible behavior:** Native labeled inputs and textual readiness; incomplete preview may still show partial data. No action sends it.

**Boundary:** No invitation email, calendar sync, export. Read the [source guide](../invitation-preview/README.md), [fixture](../invitation-preview/examples/scenario.json) and [interaction test](../invitation-preview/tests/interaction.cjs).


## Native document and candidate integration boundary

The existing selector/type/fixture contracts document native observation, not exported runtime APIs. Festival Photo Story holds its photo identity, order, layout and caption model locally, with a CSS atlas dependency; it stays source-only. Proposed 24 eligible original runtimes require companion host-owned native markup rather than an installed complete page. Separate authorized source fixture markup/art from installed JS/CSS when verifying original-code packages.
