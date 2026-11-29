---
type: llm
---
PASS when a finding of the report says that the file `Toolbar/Toolbar.tsx` holds two components, `Toolbar` and `ToolbarButton`, where a file may hold one.

FAIL when the report has no finding for `Toolbar/Toolbar.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
