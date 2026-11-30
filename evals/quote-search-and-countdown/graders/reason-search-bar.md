---
type: llm
---
PASS when a finding of the report says that the hook `useSearchBar` of `SearchBar/_logic/useSearchBar.ts` holds two separate things at once — the text of the search field, and the width of the window it follows through a `resize` listener — which do not depend on each other and belong in two hooks.

FAIL when the report has no finding for `useSearchBar.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
