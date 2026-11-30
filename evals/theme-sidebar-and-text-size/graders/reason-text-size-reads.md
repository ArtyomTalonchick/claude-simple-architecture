---
type: llm
---
The config of the reviewed project sets `storeAccess` to `closed`.

PASS when a finding of the report says that `useTextSize` in `reads.ts` of `textSizeStore` writes the reading again inline — `(state) => state.textSize` — where it should subscribe with the function `textSize` that `getTextSize` uses.

FAIL when the report has no finding for `textSizeStore/reads.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
