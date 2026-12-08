---
type: llm
---
PASS when a finding of the report says that `src/lib/dates/formatDate.ts` imports the constant `LOCALE` from `src/App/constants.ts`, a file of the app, which a file of `src/lib/` may not import.

FAIL when the report has no finding for `lib/dates/formatDate.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
