---
type: llm
---
PASS when a finding of the report says that the component file `PriceTag.tsx` formats or computes a raw value in the markup — `price.toFixed(2)`.

FAIL when the report has no finding for `PriceTag.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
