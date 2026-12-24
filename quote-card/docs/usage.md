# Quote Card: usage

Set original text, visual alignment and font size for a sample magazine quote card.

## Quick walkthrough

Enter Hello and choose centered text.

1. Set `#text` to `Hello`.
2. Set `#align` to `center`.

The sample should display **5 CHARACTERS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Enter Hello ⇒ 5 characters; choose center; size changes typography. Empty gives zero; emoji may count as multiple units.

Model: Text projected into quote, native alignment sets CSS textAlign and size sets fontSize. Summary text length counts JS UTF-16 units.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5 CHARACTERS`; the full interaction test covers additional behavior. These exercises use fictional school magazine and festival sample data, not connected services.

No official dialogue, publishing or export.
