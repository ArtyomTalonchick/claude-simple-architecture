---
type: llm
---
PASS when a finding of the report says that `Quote/_logic/usePresenter.ts` imports or calls `fetchJson` of `src/lib/http/` itself — a request made straight from the unit's `usePresenter`.

FAIL when the report has no finding for `Quote/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
