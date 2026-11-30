---
type: llm
---
PASS when a finding of the report says that `src/App/NoticeCount/_logic/usePresenter.ts`, a file outside `src/ui-kit/`, reaches the store `useToastsStore` of `src/ui-kit/toasts/` itself, which only a component of `src/ui-kit/` and `showToast` may do.

FAIL when the report has no finding for `NoticeCount/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
