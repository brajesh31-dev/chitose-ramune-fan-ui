# Photo Icon Match: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#reset` (button, Reset game)

## Feedback to verify

- `#summary` (span)
- `#deck` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/3 MATCHES · 1 MOVES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Numbered native buttons update accessible names with revealed/matched state; focus restored. Fixed deck not random.

Try the actual sequence: Card 1 + Card 5 Sun ⇒ one match, one move. Try mismatched Soda/Fan ⇒ move increments, next click clears pair. Reset returns zero. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
