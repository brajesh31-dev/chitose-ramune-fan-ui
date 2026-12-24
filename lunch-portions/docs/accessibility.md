# Lunch Portions: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#people` (input, Sample guests)
- `#servings` (input, Portions per guest)
- `#extra` (input, Extra portions)

## Feedback to verify

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

In the sample, `#result` must expose 24 portions. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labelled numbers and textual invalid state; blank extra currently treated as zero so avoid implying required fields. Output is arithmetic only.

Try the actual sequence: Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
