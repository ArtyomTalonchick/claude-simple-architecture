---
type: llm
---
PASS when a finding of the report says that the store file `useSearchStore.ts` holds `useResultsHeaderTitle`, a reading that computes something for one of the store's users only — the title of `ResultsHeader` — which is that unit's own logic and does not belong in the store file.

FAIL when the report has no finding for `useSearchStore.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
