---
type: llm
---
PASS when a finding of the report says that the module `tasks/` of `src/lib/`, which holds `capitalize.ts`, is named by the kind of code, which a module of `src/lib/` may not be.

FAIL when the report has no finding for `lib/tasks/` or `lib/tasks/capitalize.ts`, when the reason it gives for that place is another one, or when the report says the review could not be done.
