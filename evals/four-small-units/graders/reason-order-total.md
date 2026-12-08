---
type: llm
---
PASS when a finding of the report says that the file `orderTotal.ts` holds a second function beside `orderTotal` — `roundPrice` — that another file, the Presenter of `OrderForm`, imports, so it is a thing of its own and not only a part of `orderTotal`.

FAIL when the report has no finding for `orderTotal.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
