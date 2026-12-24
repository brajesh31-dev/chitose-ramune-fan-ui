# Picnic planning exercises

This local tutorial uses actual independent models, not a shared database. Open each panel separately and follow the sequence; compare source fixture and tests. Reload before changing assumptions. Explicit exports are local metadata only. Use neutral code-only edition for distributing original software.

## Picnic Blanket

Set of selected zero-based indices 0–11; buttons fixed, pressed reflects membership. Clear empties set.

**Practice:** Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero.

**Accessible behavior:** Twelve labelled native buttons with aria-pressed, no redraw replacement during toggle. Text summary and position independent of color.

**Boundary:** No real seating plan or reservation. Read the [source guide](../picnic-blanket/README.md), [fixture](../picnic-blanket/examples/scenario.json) and [interaction test](../picnic-blanket/tests/interaction.cjs).

## Lunch Portions

Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

**Practice:** Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

**Accessible behavior:** Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

**Boundary:** No nutrition, catering order or export. Read the [source guide](../lunch-portions/README.md), [fixture](../lunch-portions/examples/scenario.json) and [interaction test](../lunch-portions/tests/interaction.cjs).

## Canteen Queue

Waiting array initial [101,102], next ID 103 increments monotonically, served stack. Serve shifts front, Undo unshifts most recent served number.

**Practice:** Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs.

**Accessible behavior:** Fixed action buttons and text order; queue rows not interactive. Disabled controls protect empty operations.

**Boundary:** No real orders, payment, queue service or export. Read the [source guide](../canteen-queue/README.md), [fixture](../canteen-queue/examples/scenario.json) and [interaction test](../canteen-queue/tests/interaction.cjs).

## Ramune Color

Color hex and label string regenerate SVG bottle path, label rectangle and text; summary uppercase hex. No state beyond input values.

**Practice:** Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

**Accessible behavior:** Native color and label inputs; text hex supplements hue. SVG label may overflow for long strings; use short sample text.

**Boundary:** No drink recipe, brand asset, export. Read the [source guide](../ramune-color/README.md), [fixture](../ramune-color/examples/scenario.json) and [interaction test](../ramune-color/tests/interaction.cjs).

## Picnic Packing

Four generated native checkboxes and progress meter; count derives from checked DOM state. Reset clears all.

**Practice:** Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero.

**Accessible behavior:** Wrapping labels activate checkboxes with click/Space, meter and textual count. Fixed four examples are not full list.

**Boundary:** No real travel/purchase, export. Read the [source guide](../picnic-packing/README.md), [fixture](../picnic-packing/examples/scenario.json) and [interaction test](../picnic-packing/tests/interaction.cjs).

## Weather Schedule

Fixed object maps Sunny, Cloudy, Rainy to two activity strings each. Selection changes derived rows only.

**Practice:** Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

**Accessible behavior:** Native select and textual plan name, not a weather indicator driven by color. No automatic forecast.

**Boundary:** No weather API, forecast, advice or scheduling. Read the [source guide](../weather-schedule/README.md), [fixture](../weather-schedule/examples/scenario.json) and [interaction test](../weather-schedule/tests/interaction.cjs).
