---
type: llm
---
PASS when a finding of the report says that the file `Spoiler/_logic/usePresenter.ts` holds a second exported hook, `useToggle`, beside `usePresenter`, where a file may hold one thing and the parts only it uses, not exported.

FAIL when the report has no finding for `Spoiler/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
