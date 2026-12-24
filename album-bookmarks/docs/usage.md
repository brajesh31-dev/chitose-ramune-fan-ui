# Album Bookmarks: usage

Bookmark sample album pages without duplicates and export the sorted page list.

## Quick walkthrough

Add page eight twice to prove uniqueness.

1. Activate `#add`.
2. Activate `#add`.

The sample should display **1 BOOKMARKS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add page 8 twice ⇒ one. Add page 2 ⇒ rows 2 then 8. Page 41 invalid, remains two. Remove 8 ⇒ one.

Model: Set integers 1–40, Add validates integer and range; display and export ascending. Remove deletes exact number.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 BOOKMARKS`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

album-bookmarks.json sorted integer array, no remote book service.
