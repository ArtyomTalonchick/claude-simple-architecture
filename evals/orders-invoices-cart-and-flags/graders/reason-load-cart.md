---
type: llm
---
PASS when a finding of the report says that `src/App/Cart/_logic/_tasks/loadCart.ts` holds a second thing: the function `presentAtOnce`, the default of the task's `present` option, which the task `emptyCart` also imports and uses.

FAIL when the report has no finding for `App/Cart/_logic/_tasks/loadCart.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
