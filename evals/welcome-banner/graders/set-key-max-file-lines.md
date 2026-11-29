---
type: llm
---
The config of the reviewed project sets the key `maxFileLines`.

PASS when the report never says that `maxFileLines` takes its default.

FAIL when the report says that `maxFileLines` is absent from the config or is not set, or when it calls the value of `maxFileLines` a default.
