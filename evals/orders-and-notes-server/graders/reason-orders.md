---
type: llm
---
PASS when a finding of the report says that the request handler in `orders/orders.ts` runs the steps of a business action itself where a separate function should hold them.

FAIL when the report has no finding for `orders/orders.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
