# Citrus Tile Pattern: usage

Cycle decorative citrus colors in a symmetric grid pattern.

## Quick walkthrough

Color one tile and its horizontally mirrored counterpart.

1. Activate `[aria-label="Tile 1 color 1"]`.

The sample should display **2 COLORED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Default mirror enabled; click Tile 1 color 1 ⇒ tiles 1 and 4 color 2, count 2. Disable mirror and cycle single tile; reset.

Model: 12 numeric color indices 0–2, three color palette values. Click cycles; mirror checkbox applies same next value to reflected column within row. Reset zeros all.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 COLORED`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No physical tile construction or export.
