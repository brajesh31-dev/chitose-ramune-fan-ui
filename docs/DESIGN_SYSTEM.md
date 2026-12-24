# Magazine design system

Sunlit paper, translucent cyan and cobalt ink distinguish illustrations and actual panels. Maintain readable typography, native button targets and spacing; no official artwork. Do not rely on CSS color alone. Verify responsive dimensions including reduced motion.

## Festival Photo Story

Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

**Practice:** Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

**Accessible behavior:** Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

**Boundary:** festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload. Read the [source guide](../festival-photo-story/README.md), [fixture](../festival-photo-story/examples/scenario.json) and [interaction test](../festival-photo-story/tests/interaction.cjs).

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

## Photo Icon Match

Fixed six symbols, open index list, matched Set and moves. Second distinct pick increments; match clears temporary picks, mismatch remains until next click. Matched card clicks ignored.

**Practice:** Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero.

**Accessible behavior:** Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

**Boundary:** No scoring service, audio or export. Read the [source guide](../photo-icon-match/README.md), [fixture](../photo-icon-match/examples/scenario.json) and [interaction test](../photo-icon-match/tests/interaction.cjs).
