# Picnic Packing: usage

Check sample picnic equipment, track item progress and reset.

## Quick walkthrough

Check Blanket in the sample packing list.

1. Activate `#items input:first-child`.

The sample should display **1/4 PACKED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Check Blanket gives 1/4; check Program cards gives 2/4; uncheck one; Reset returns zero.

Model: Four generated native checkboxes and progress meter; count derives from checked DOM state. Reset clears all.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 PACKED`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real travel/purchase, export.
