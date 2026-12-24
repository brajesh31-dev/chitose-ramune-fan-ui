# Invitation Preview: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#title` (input, Event title)
- `#date` (input, Date)
- `#place` (input, Imagined venue)

## Feedback to verify

- `#summary` (span)
- `#invite` (div)
- `#title-out` (h3)
- `#date-out` (p)
- `#place-out` (p)
- `#status` (p, role=status)

In the sample, `#summary` must expose INCOMPLETE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labeled inputs and textual readiness; incomplete preview may still show partial data. No action sends it.

Try the actual sequence: Title Picnic day updates preview; clearing place ⇒ INCOMPLETE. Restore place ⇒ PREVIEW COMPLETE. Blank title or date also incomplete. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
