---
type: llm
---
PASS when a finding of the report says that the component file `TitleField.tsx` picks a value in the markup — the fallback `title || 'Untitled'` — which is a computation that belongs outside the markup file.

FAIL when the report has no finding for `TitleField.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
