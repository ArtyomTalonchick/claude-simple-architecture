---
type: llm
---
PASS when a finding of the report says that the constant `TAX_RATE` of `CartSummary/constants.ts` has only one user file and belongs in that file.

FAIL when the report has no finding for `CartSummary/constants.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
