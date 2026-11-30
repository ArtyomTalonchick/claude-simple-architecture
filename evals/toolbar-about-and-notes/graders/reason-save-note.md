---
type: llm
---
PASS when a finding of the report says that the function `shorten`, declared inside `saveNote` in `NoteForm/_logic/_tasks/saveNote.ts`, is a second function in the file: it uses nothing of the call of `saveNote`.

FAIL when the report has no finding for `saveNote.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
