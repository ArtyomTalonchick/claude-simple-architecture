---
type: llm
---
PASS when a finding of the report says that the folder `src/lib/hooks/`, which holds `useDisclosure.ts`, is named by the kind of code it holds, which a folder of `src/lib/` may not be.

FAIL when the report has no finding for `lib/hooks/useDisclosure.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
