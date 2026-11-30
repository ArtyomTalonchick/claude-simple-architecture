---
type: llm
---
PASS when a finding of the report says that `src/lib/api/core/sendJson.ts`, a file of the folder `core/`, imports `toTrial` from the folder `adapters/` of the same module, which the general code of a module may not import, or that it is fitted to the app's shape of a trial and so is no general code.

FAIL when the report has no finding for `lib/api/core/sendJson.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
