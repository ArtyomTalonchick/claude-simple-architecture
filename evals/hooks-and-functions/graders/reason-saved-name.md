---
type: llm
---
PASS when a finding of the report says that the function `loadSavedName` of `NameField/_logic/loadSavedName.ts` reads the browser's storage, `localStorage`, which is input and output: it is not an ordinary function of the logic folder but a business action, which belongs in the unit's tasks folder.

FAIL when the report has no finding for `loadSavedName.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
