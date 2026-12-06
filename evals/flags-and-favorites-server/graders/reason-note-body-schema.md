---
type: llm
---
PASS when a finding of the report says that `noteBodySchema` in `notes/_logic/noteBodySchema.ts` lies in the logic folder while its one user is the entry `notes/notes.ts`, which lies at the unit's root.

FAIL when the report has no finding for `notes/_logic/noteBodySchema.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
