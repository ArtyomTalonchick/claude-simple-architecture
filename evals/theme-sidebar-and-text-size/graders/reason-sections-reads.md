---
type: llm
---
The config of the reviewed project sets `storeAccess` to `closed`.

PASS when a finding of the report says that the file `reads.ts` of `sectionsStore` exports `openSectionIds`, the function `(state) => value` that its read function and its read hook are built on, which must stay private to the file.

FAIL when the report has no finding for `sectionsStore/reads.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
