---
type: llm
---
PASS when a finding of the report says that `NoteList/_logic/usePresenter.ts` imports from inside its child unit `NoteRow` — from `NoteRow/_logic/usePresenter.ts` — and not from the child's component file, `NoteRow.tsx`.

FAIL when the report has no finding for `NoteList/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
