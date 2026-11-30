---
type: llm
---
PASS when a finding of the report says that the function `formatVotes` of `src/shared/formatVotes.ts` is used by one app only, `client`, and so does not belong in the shared package.

FAIL when the report has no finding for `shared/formatVotes.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
