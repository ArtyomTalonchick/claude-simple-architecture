---
type: llm
---
PASS when a finding of the report says that the type `Badge`, the union of the result types of `newBadge` and `saleBadge`, does not belong in `Badges/_logic/_utils/saleBadge.ts`: it is part of the API of neither function, and its one user file, `Badges/_logic/usePresenter.ts`, is where it belongs.

FAIL when the report has no finding for `saleBadge.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
