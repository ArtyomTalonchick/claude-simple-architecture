---
type: llm
---
PASS when a finding of the report says that the entry folder `CartSummary/_logic/_utils/cartTotal/` has two entries — both `index.ts` and `cartTotal.ts`, the file named as the folder — where an entry folder has one, named either way.

FAIL when the report has no finding for the folder `cartTotal/` or a file in it, when the reason it gives is another one — `index.ts` as a re-export or a second thing in a file, with no word of the two entries — or when the report says the review could not be done.
