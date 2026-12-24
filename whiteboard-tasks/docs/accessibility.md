# Whiteboard Tasks: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#task` (input, Task)
- `#add` (button, Add task)

## Feedback to verify

- `#summary` (span)
- `#board` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/1 COMPLETE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named buttons include task text, dynamic redraw may lose focus. Status shown as completion count and row text.

Try the actual sequence: Add Arrange photos, toggle ⇒ 1/1. Repeat add rejects identical, case variant distinct. Toggle twice restores; remove gives 0/0. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
