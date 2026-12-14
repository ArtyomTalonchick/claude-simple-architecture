---
type: llm
---
PASS when a finding of the report says that `PriceList/PriceRow/_logic/_utils/priceLabel.ts` imports a type from `PriceRow.tsx`, the component of its own unit, which a file of the logic folder may not import.

FAIL when the report has no finding for `priceLabel.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
