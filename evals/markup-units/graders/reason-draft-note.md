---
type: llm
---
PASS when a finding of the report says that the component file `DraftNote.tsx` has a click handler written in the markup that does more than call one handler of its logic file — the arrow that calls `pin()` and then `clear()`.

FAIL when the report has no finding for `DraftNote.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
