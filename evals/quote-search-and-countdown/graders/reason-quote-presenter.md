---
type: llm
---
PASS when a finding of the report says that `Quote/_logic/usePresenter.ts` calls the server request `getQuote` itself, in its `refresh` handler, where a business action of a tasks folder must call it.

FAIL when the report has no finding for `Quote/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
