---
type: llm
---
PASS when a finding of the report says that `ArticleSearch/_logic/usePresenter.ts` calls `searchArticles` from an effect that follows a value — the `useEffect` with `settledQuery`, the delayed value of `useDebouncedValue`, in its dependency list — where the handler that changes the query should call it.

FAIL when the report has no finding for `ArticleSearch/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
