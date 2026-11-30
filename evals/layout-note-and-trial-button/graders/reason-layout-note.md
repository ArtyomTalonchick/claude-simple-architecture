---
type: llm
---
PASS when a finding of the report says that `src/App/LayoutNote/_logic/usePresenter.ts` imports `useWindowWidth` from a file inside the folder `src/lib/window/` — `adapters/useWindowWidth` — and not through the folder's `index`, which is its only entry.

FAIL when the report has no finding for `App/LayoutNote/_logic/usePresenter.ts`, when the reason it gives for that file is another one — that a Presenter may not read the window's width, or that only a business action may — or when the report says the review could not be done.
