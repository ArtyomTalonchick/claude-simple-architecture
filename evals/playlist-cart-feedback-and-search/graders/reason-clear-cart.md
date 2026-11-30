---
type: llm
---
PASS when a finding of the report says that `clearCart` of `Cart/_logic/clearCart.ts` clears the cart, a business action, and so belongs in the folder `Cart/_logic/_tasks/` and not beside it in `Cart/_logic/`.

FAIL when the report has no finding for `Cart/_logic/clearCart.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
