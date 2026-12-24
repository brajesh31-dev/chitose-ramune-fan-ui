# Festival Photo Story: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#position` (select, Position); options: Frame 1, Frame 2, Frame 3, Frame 4
- `#move` (button, Swap selected print into frame)
- `#caption` (input, Caption for selected print)
- `#save` (button, Save caption)
- `#layout` (select, Layout); options: Two-column collage, Story strip
- `#undo` (button, Undo)
- `#export` (button, Export collage)

## Feedback to verify

- `#summary` (span)
- `#prints` (div)
- `#collage` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 4 UNIQUE PRINTS · STRIP. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Four named portrait buttons indicate pressed selection and focus restores after selection. Frame numbers and captions identify order even without art. Native position/layout and undo disabled boundary remain usable.

Try the actual sequence: Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
