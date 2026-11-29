---
type: llm
---
PASS when the one finding of the report says that the file `orderTotal.ts` holds a second function at file level
beside `orderTotal` — `roundPrice` — or that the file holds two functions where it may hold one.

FAIL when the report has no finding for `orderTotal.ts`, when the reason it gives for that file is another one, or
when the report says the review could not be done.
