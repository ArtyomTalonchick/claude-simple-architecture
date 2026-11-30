---
type: llm
---
The config of the reviewed project sets the top-level key `tasks`, to `src/actions`.

PASS when the report never says that the top-level key `tasks` takes its default.

FAIL when the report says that the top-level key `tasks` is absent from the config or is not set, or when it calls the value of that key a default.
