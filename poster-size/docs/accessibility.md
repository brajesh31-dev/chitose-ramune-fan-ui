# Poster Size: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#width` (input, Width units)
- `#height` (input, Height units)

## Feedback to verify

- `#summary` (span)
- `#poster` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 900 SQUARE UNITS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native ranges support arrows; summary reports area, not actual print size. Verify text and bars independently.

Try the actual sequence: Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
