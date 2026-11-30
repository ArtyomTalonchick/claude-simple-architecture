---
type: llm
---
PASS when a finding of the report says that `useSearch.ts` of `src/App/SearchBox/_logic/` and `toQuery.ts`, which only it uses, lie side by side with no folder of their own.

FAIL when the report has no finding for `SearchBox/_logic/useSearch.ts` or `SearchBox/_logic/toQuery.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
