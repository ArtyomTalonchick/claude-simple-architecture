---
type: llm
---
PASS when a finding of the report says that the account card of `src/App/AccountCard/` hands its child unit `AccountHeader` a handler, `onRefresh`, that only calls the task `loadAccount` — the child calls the task in its own Presenter.

FAIL when the report has no finding for `src/App/AccountCard/`, when the reason it gives is another one, or when the report says the review could not be done.
