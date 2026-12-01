---
type: llm
---
PASS when a finding of the report says that the folder `tasks/` of `src/utils/`, which holds `capitalize.ts`, does not belong in `src/utils/`.

FAIL when the report has no finding for `utils/tasks/` or `utils/tasks/capitalize.ts`, when the reason it gives for that place is another one, or when the report says the review could not be done.
