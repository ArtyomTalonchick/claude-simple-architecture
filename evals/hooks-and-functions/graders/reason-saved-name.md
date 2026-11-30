---
type: llm
---
PASS when a finding of the report says that the function `loadSavedName` of `NameField/_logic/loadSavedName.ts`, a file of the logic folder outside its tasks folder, reads the browser's storage, `localStorage`.

FAIL when the report has no finding for `loadSavedName.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
