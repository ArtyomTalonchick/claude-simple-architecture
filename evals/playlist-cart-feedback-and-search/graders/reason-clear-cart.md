---
type: llm
---
PASS when a finding of the report says that `clearCart` of `Cart/_logic/clearCart.ts`, which clears the cart, is a business action that lies outside the folder `Cart/_logic/_tasks/`.

FAIL when the report has no finding for `Cart/_logic/clearCart.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
