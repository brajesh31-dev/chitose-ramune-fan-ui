# Festival Banner: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#text` (input, Text)
- `#color` (input, Stripe)
- `#pitch` (input, Pitch)

## Feedback to verify

- `#summary` (span)
- `#banner` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 30 PX STRIPES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native fields with visible text and pitch; color may reduce contrast, manually inspect. No auto contrast or required title.

Try the actual sequence: Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
