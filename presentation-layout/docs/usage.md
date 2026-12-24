# Presentation Layout: usage

Switch sample classroom presentation between split, title and stacked layouts.

## Quick walkthrough

Choose stacked classroom presentation layout.

1. Set `#layout` to `stacked`.

The sample should display **STACKED LAYOUT** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select title ⇒ content hidden; select stacked ⇒ visible. Edit title and observe heading, clear title allowed.

Model: Native title and layout options, CSS data-layout drives layout. title hides content, stacked/split show; title text safely reflected.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `STACKED LAYOUT`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No slideshow export, publishing or online content.
