---
type: llm
---
PASS when a finding of the report says that the file `InviteForm/_logic/_tasks/sendInvite.ts` is longer than the limit of 24 lines of the config, so the functions above the task move out of its file.

FAIL when the report has no finding for `sendInvite.ts`, when the reason it gives for that file is another one — the functions only the task uses as second things, with no word of the limit — or when the report says the review could not be done.
