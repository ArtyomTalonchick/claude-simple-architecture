---
type: llm
---
PASS when a finding of the report says that the plain functions of `SearchBox` are split between two layouts — `trimQuery` in `_logic/_utils/` and `highlightMatch` flat in `_logic/` — where a unit keeps all its plain functions flat or all in its `_utils` folder.

FAIL when the report has no finding for `SearchBox/_logic/`, when the reason it gives is another one, or when the report says the review could not be done.
