# Ramune Color: usage

Change the decorative color and label of an imaginary soda bottle graphic.

## Quick walkthrough

Recolor the imaginary bottle and replace its label.

1. Set `#color` to `#ffdb60`.
2. Set `#label` to `Picnic`.

The sample should display **#FFDB60** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set #ffdb60 ⇒ path fill same lowercase and summary uppercase. Label Picnic shows SVG text. Clear label, bottle still rendered.

Model: Color hex and label string regenerate SVG bottle path, label rectangle and text; summary uppercase hex. No state beyond input values.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `#FFDB60`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No drink recipe, brand asset, export.
