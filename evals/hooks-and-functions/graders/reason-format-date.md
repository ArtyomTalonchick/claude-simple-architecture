---
type: llm
---
PASS when a finding of the report says that the function `useFormatDate` of `DateLabel/_logic/useFormatDate.ts` is named as a hook — with the `use` prefix — but calls no hook: it only formats a date, so it is an ordinary function under a wrong name.

FAIL when the report has no finding for `useFormatDate.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
