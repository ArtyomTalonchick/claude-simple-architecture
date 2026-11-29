---
type: llm
---
PASS when a finding of the report says that `Inbox/_logic/usePresenter.ts` imports the components `InboxEmpty` and `InboxMessages`, which a file of its kind may not import.

FAIL when the report has no finding for `Inbox/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
