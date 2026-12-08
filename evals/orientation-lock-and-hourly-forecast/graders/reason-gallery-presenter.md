---
type: llm
---
PASS when a finding of the report says that the Presenter of `Gallery` calls `lockLandscape` of `lib/orientation` itself, where a one-off act on the platform is called by a task — the handler calls the task, and the task calls lib.

FAIL when the report has no finding for `Gallery/_logic/usePresenter.ts`, when the reason it gives is another one — the Presenter as stateful logic, the call as one that should go through a lib adapter or a hook — or when the report says the review could not be done.
