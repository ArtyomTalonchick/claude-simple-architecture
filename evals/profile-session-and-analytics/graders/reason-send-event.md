---
type: llm
---
PASS when a finding of the report says that `src/lib/analytics/core/sendEvent.ts`, a file of a lib module, imports the store `useSessionStore` of `src/stores/`, which code of lib may not import.

FAIL when the report has no finding for `lib/analytics/core/sendEvent.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
