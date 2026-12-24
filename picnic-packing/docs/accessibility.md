# Picnic Packing: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#reset` (button, Reset packing)

## Feedback to verify

- `#summary` (span)
- `#meter` (progress)
- `#items` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 PACKED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Wrapping labels activate checkboxes with click/Space, meter and textual count. Fixed four examples are not full list.

Try the actual sequence: Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
