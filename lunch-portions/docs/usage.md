# Lunch Portions: usage

Calculate sample spare picnic portions from individual servings, guests and extra portions.

## Quick walkthrough

Change fictional guest count to ten.

1. Set `#people` to `10`.

The sample should display **24 portions** at `#result`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial 20 portions; people 10 gives 24. People 0 or 41 invalid, restore 10. Extra 0 allowed, fraction rejected.

Model: Three integer fields, people 1–40, servings 1–10, extra 0–20; formula people×servings+extra. Invalid gives dash and status; blank extra coerces zero under current implementation.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `24 portions`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No nutrition, catering order or export.
