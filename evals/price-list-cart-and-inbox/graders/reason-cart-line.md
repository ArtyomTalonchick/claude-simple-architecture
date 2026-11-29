---
type: llm
---
PASS when a finding of the report says that `Cart/CartLine/_logic/usePresenter.ts` imports from its parent unit, `Cart`, which it may not import from.

FAIL when the report has no finding for `Cart/CartLine/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
