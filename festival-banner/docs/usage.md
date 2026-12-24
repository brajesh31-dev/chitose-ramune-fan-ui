# Festival Banner: usage

Customize festival banner title, stripe color and stripe pitch in a live graphic preview.

## Quick walkthrough

Edit banner text and stripe pitch.

1. Set `#text` to `Picnic`.
2. Set `#pitch` to `30`.

The sample should display **30 PX STRIPES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Enter Picnic; pitch 30 shows 30 PX STRIPES. Change color and observe alternate band, not text change. Delete title gives blank but valid decorative scene.

Model: Text and color native inputs, pitch range; preview text via textContent and repeating linear gradient with first/second bands of equal pitch.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `30 PX STRIPES`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No banner publishing or exported image.
