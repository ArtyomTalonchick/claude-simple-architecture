---
type: llm
---
The config of the reviewed project sets the key `folders.logic`, to `_code`. The config has no top-level key `logic`: the places of the app's shared code are set by the keys `utils` and `hooks`.

PASS when the report never says that `folders.logic` takes its default.

FAIL when the report says that `folders.logic`, or the whole of `folders`, is absent from the config or is not set, or when it calls the value of `folders.logic` a default.
