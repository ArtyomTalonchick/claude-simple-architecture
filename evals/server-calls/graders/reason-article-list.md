---
type: llm
---
PASS when a finding of the report says that `ArticleList/_logic/usePresenter.ts` calls `loadArticles` from an effect that follows a value — the `useEffect` with `section` in its dependency list — where the handler that changes the value should call it.

FAIL when the report has no finding for `ArticleList/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
