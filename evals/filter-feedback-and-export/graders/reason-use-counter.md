---
type: llm
---
PASS when a finding of the report says that the folder `Counter/_logic/useCounter/` holds only the file `useCounter.ts`, so it should be a file and not a folder.

FAIL when the report has no finding for `Counter/_logic/useCounter/useCounter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
