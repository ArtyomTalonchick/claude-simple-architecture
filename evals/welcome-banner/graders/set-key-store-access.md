---
type: llm
---
The config of the reviewed project sets the key `storeAccess`.

PASS when the report never says that `storeAccess` takes its default.

FAIL when the report says that `storeAccess` is absent from the config or is not set, or when it calls the value of `storeAccess` a default.
