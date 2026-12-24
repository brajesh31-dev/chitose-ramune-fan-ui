# Canteen Queue: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#next` (button, Add order)
- `#serve` (button, Serve first)
- `#undo` (button, Undo serve)

## Feedback to verify

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 WAITING. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Fixed action buttons and text order; queue rows not interactive. Disabled controls protect empty operations.

Try the actual sequence: Issue 103, serve 101: two waiting. Undo restores 101 ahead of 102/103. Serve repeatedly until empty and disabled; undo restores only served entries, not issued IDs. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
