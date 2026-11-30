---
type: llm
---
PASS when a finding of the report says that `src/App/SignUpForm/_logic/signUpSchemas.ts` holds two schemas, `emailSchema` and `passwordSchema`, each with a user of its own, where each schema takes a file of its own.

FAIL when the report has no finding for `SignUpForm/_logic/signUpSchemas.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
