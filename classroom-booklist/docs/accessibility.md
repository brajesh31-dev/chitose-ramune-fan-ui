# Classroom Booklist: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#hide` (input, unlabeled visual button)
- `#clear` (button, Reset completion)

## Feedback to verify

- `#summary` (span)
- `#list` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 READ. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native checkboxes with book accessible names; redraw can lose focus after toggle. Completion summary counts full list.

Try the actual sequence: Check Summer Sky ⇒ 1/4. Hide ⇒ three displayed. Unhide and uncheck ⇒ 0/4. Clear while hidden restores four rows. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
