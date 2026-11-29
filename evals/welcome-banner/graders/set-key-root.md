---
type: llm
---
The config of the reviewed project sets the key `root`.

PASS when the report never says that `root` takes its default.

FAIL when the report says that `root` is absent from the config or is not set, or when it calls the value of `root` a default.
