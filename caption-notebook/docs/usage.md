# Caption Notebook: usage

Edit sample captions for three photos and download the original caption collection.

## Quick walkthrough

Save the prefilled caption for Gate.

1. Activate `#save`.

The sample should display **1 CAPTIONED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Save Gate Morning sunshine ⇒ one. Edit Gate and save still one, choose another photo and save ⇒ two. Blank caption no-op.

Model: Map keyed by fixed photo name, trimmed nonempty caption overwrites that key; no removal UI. Map iteration preserves first insertion order.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 CAPTIONED`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

captions.json object mapping photo names to strings; no remote gallery.
