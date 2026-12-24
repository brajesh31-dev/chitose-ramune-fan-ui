# Photo Print Sort: usage

Arrange sample festival photo prints by title, time or favorite status.

## Quick walkthrough

Mark Picnic as favorite and show favorites only.

1. Activate `#prints .card:nth-child(3) button`.
2. Activate `#only`.

The sample should display **1 PRINTS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Favorite Picnic and show favorites only gives one; uncheck filter restores all four. Sort Title puts Banner first. Unfavorite last item while filtered gives zero; clear filter restores it.

Model: Four static title/time records with stable original indices; a Set contains favorite IDs. Sorting derives a fresh array; filter affects visible rows only.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 PRINTS`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No export, real photo library or image editing.
