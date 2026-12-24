# Picnic Blanket: usage

Lay out sample picnic blanket spots and count the chosen places.

## Quick walkthrough

Mark the second picnic blanket spot.

1. Activate `[aria-label="Spot 2"]`.

The sample should display **1 PLACES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Toggle Spot 2: one, Spot 2 again zero. Toggle Spots 1 and 12: two; clear resets to zero.

Model: Set of selected zero-based indices 0–11; buttons fixed, pressed reflects membership. Clear empties set.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 PLACES`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No real seating plan or reservation.
