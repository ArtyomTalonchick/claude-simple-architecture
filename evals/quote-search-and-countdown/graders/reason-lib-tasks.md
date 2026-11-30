---
type: llm
---
PASS when a finding of the report says that `src/lib/` holds a folder `tasks/`, with `readStored.ts` in it, and that `src/lib/` may hold no such folder: the function belongs in a folder of `src/lib/` named by what it is about.

FAIL when the report has no finding for `lib/tasks/` or `lib/tasks/readStored.ts`, when the reason it gives for that place is another one, or when the report says the review could not be done.
