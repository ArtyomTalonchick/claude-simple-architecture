---
type: llm
---
PASS when a finding of the report says that the component `OrderCard` of `src/lib/ui-kit/` is a card of an order, a thing of the app, and so does not belong among the generic components of `src/lib/ui-kit/`.

FAIL when the report has no finding for `lib/ui-kit/OrderCard/OrderCard.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
