---
type: llm
---
PASS when a finding of the report says that `ContactList/_logic/usePresenter.ts`, a file of the app that is not a test, imports `sampleContacts` from `testing/contactFixtures.ts`, a file of the folder of test fixtures.

FAIL when the report has no finding for `ContactList/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
