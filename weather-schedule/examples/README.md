# Weather Schedule: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `weather-schedule/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Choose Rainy for a fictional alternate activity plan.

Expected: `RAINY PLAN` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Rainy gives Classroom cards and Library story. Sunny gives Outdoor photo wall and Picnic story. Return rainy has same predefined rows.

Native select and textual plan name, not a weather indicator driven by color. No automatic forecast.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No weather API, forecast, advice or scheduling.
