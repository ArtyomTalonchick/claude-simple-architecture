---
type: llm
---
PASS when a finding of the report says that the constants file `Rating/_logic/constants.ts` lies in the logic folder, where a constants file does not belong.

FAIL when the report has no finding for `Rating/_logic/constants.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
