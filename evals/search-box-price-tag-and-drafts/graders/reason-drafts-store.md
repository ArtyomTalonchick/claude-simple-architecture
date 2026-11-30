---
type: llm
---
PASS when a finding of the report says that the store `useDraftsStore` lies in the logic folder of the unit `DraftList`, `src/App/DraftList/_logic/`, where a store does not belong.

FAIL when the report has no finding for `DraftList/_logic/useDraftsStore.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
