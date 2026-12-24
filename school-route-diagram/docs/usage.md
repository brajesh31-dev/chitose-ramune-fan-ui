# School Route Diagram: usage

Select an imaginary festival walking route and highlight its decorative map segments, not real navigation.

## Quick walkthrough

Choose the picnic path on the imaginary diagram.

1. Set `#route` to `Picnic`.

The sample should display **Gate → Picnic → Stage** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Choose Picnic ⇒ Gate → Picnic → Stage; two active lines. Gallery ⇒ Gate → Gallery → Stage, two different active lines.

Model: Fixed four fictional nodes and two two-edge paths. Selection redraws SVG with thick active and thin other edges, textual route order.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Gate → Picnic → Stage`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No navigation, maps, safety guidance or export.
