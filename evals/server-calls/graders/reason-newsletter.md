---
type: llm
---
PASS when a finding of the report says that `Newsletter/_logic/usePresenter.ts` calls the server itself — the `fetch` in its `subscribe` handler — or that it carries out a business action that belongs in a function of the tasks folder.

FAIL when the report has no finding for `Newsletter/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
