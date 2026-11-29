---
type: llm
---
PASS when a finding of the report says that the type `NoteFilter` of `src/types/noteFilter.ts` is used only by files of the unit `NoteFilters` and so does not belong in `src/types/`.

FAIL when the report has no finding for `types/noteFilter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
