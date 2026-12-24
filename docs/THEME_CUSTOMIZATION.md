# Theme customization without losing state

Use on-file CSS custom properties in each design/tokens.json. Local overrides belong after stylesheet; preserve IDs and classes referenced by scripts. Host CSS cannot automatically restyle an iframe. Keep selected, disabled and invalid states legible with non-color cues. To change a palette value, update actual token contract and rerun source and staged screens.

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

## Festival Banner

Text and color native inputs, pitch range; preview text via textContent and repeating linear gradient with first/second bands of equal pitch.

**Practice:** Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene.

**Accessible behavior:** Native fields with visible text and pitch; color may reduce contrast, manually inspect. No auto contrast or required title.

**Boundary:** No banner publishing or exported image. Read the [source guide](../festival-banner/README.md), [fixture](../festival-banner/examples/scenario.json) and [interaction test](../festival-banner/tests/interaction.cjs).

## Ramune Color

Color hex and label string regenerate SVG bottle path, label rectangle and text; summary uppercase hex. No state beyond input values.

**Practice:** Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

**Accessible behavior:** Native color and label inputs; text hex supplements hue. SVG label may overflow for long strings; use short sample text.

**Boundary:** No drink recipe, brand asset, export. Read the [source guide](../ramune-color/README.md), [fixture](../ramune-color/examples/scenario.json) and [interaction test](../ramune-color/tests/interaction.cjs).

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

## Citrus Tile Pattern

12 numeric color indices 0–2, three color palette values. Click cycles; mirror checkbox applies same next value to reflected column within row. Reset zeros all.

**Practice:** Default mirror enabled; click Tile 1 color 1 ⇒ tiles 1 and 4 color 2, count 2. Disable mirror and cycle single tile; reset.

**Accessible behavior:** Named buttons encode position and color number, focus restored after redraw. Text count means nonzero indices.

**Boundary:** No physical tile construction or export. Read the [source guide](../citrus-tile-pattern/README.md), [fixture](../citrus-tile-pattern/examples/scenario.json) and [interaction test](../citrus-tile-pattern/tests/interaction.cjs).

## School Route Diagram

Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

**Practice:** Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines.

**Accessible behavior:** Native selector; textual route and visual stroke difference so color not sole cue. No actual route geometry.

**Boundary:** No navigation, maps, safety guidance or export. Read the [source guide](../school-route-diagram/README.md), [fixture](../school-route-diagram/examples/scenario.json) and [interaction test](../school-route-diagram/tests/interaction.cjs).
