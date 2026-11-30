---
type: llm
---
PASS when a finding of the report says that the folder `tasks/` of `src/lib/`, which holds `readStored.ts`, does not belong in `src/lib/`.

FAIL when the report has no finding for `lib/tasks/` or `lib/tasks/readStored.ts`, when the reason it gives for that place is another one, or when the report says the review could not be done.
