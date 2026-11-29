---
type: llm
---
PASS when a finding of the report says that `UserBadge/_logic/usePresenter.ts` holds no logic: it only returns the props it gets, `name` and `role`, as they are.

FAIL when the report has no finding for `UserBadge/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
