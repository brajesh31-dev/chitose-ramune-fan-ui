# Festival Photo Story: usage

Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits.

## Quick walkthrough

Move Picnic blanket to the first frame, save a new caption, then switch strip layout.

1. Activate `[aria-label="Select Picnic blanket"]`.
2. Activate `#move`.
3. Set `#caption` to `Summer picnic`.
4. Activate `#save`.
5. Set `#layout` to `strip`.

The sample should display **4 UNIQUE PRINTS · STRIP** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Picnic blanket, move to frame 1, save Summer picnic, switch strip and undo. Caption remains while layout returns grid. Move to same frame rejects and does not push history; blank caption rejects.

Model: Four immutable photo indices, order permutation, independent caption array, selected index and layout grid/strip; snapshots clone order/captions/layout before accepted edits. Selection does not mutate arrangement; Undo restores edit only, not selected photo.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `4 UNIQUE PRINTS · STRIP`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

festival-photo-story.json object layout and prints array of ordered photo/caption entries, no images or upload.
