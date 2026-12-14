---
type: llm
---
PASS when a finding of the report says that the constant `PAGE_SIZE` does not belong in `RowList/_logic/_utils/visibleRows.ts`, the file that exports it, because the function `visibleRows` does not use it.

FAIL when the report has no finding for `visibleRows.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
