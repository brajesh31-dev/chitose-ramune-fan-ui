# Poster Size: usage

Preview the area and ratio of a sample festival poster.

## Quick walkthrough

Set the width to 30 while retaining the sample height.

1. Set `#width` to `30`.

The sample should display **900 SQUARE UNITS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Width 30 with height 30 ⇒ 900; change height to 20 ⇒ 600, ratio 3/2. Width stays same geometry while height changes ratio.

Model: Two native ranges width/height map to width percent w/40 and CSS aspect ratio w/h. Summary is arithmetic area in fictional square units.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `900 SQUARE UNITS`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No printing service, actual units or export.
