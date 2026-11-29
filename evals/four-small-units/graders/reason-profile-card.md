---
type: llm
---
PASS when a finding of the report says that the component file `ProfileCard.tsx` holds logic itself — the
`useEffect` call that sets the document title — which belongs outside the markup file.

FAIL when the report has no finding for `ProfileCard.tsx`, when the reason it gives for that file is another one,
or when the report says the review could not be done.
