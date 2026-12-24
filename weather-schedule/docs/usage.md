# Weather Schedule: usage

Choose an imaginary weather scenario and see alternate sample festival activity cards.

## Quick walkthrough

Choose Rainy for a fictional alternate activity plan.

1. Set `#sky` to `Rainy`.

The sample should display **RAINY PLAN** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

Model: Fixed object maps Sunny, Cloudy, Rainy to two activity strings each. Selection changes derived rows only.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `RAINY PLAN`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No weather API, forecast, advice or scheduling.
