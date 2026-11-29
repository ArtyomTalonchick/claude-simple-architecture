---
type: llm
---
PASS when a finding of the report says that the function `exportNotes` of `src/tasks/exportNotes.ts` is called by one unit only, `ExportButton`, and belongs in the tasks folder of that unit.

FAIL when the report has no finding for `tasks/exportNotes.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
