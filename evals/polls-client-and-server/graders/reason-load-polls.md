---
type: llm
---
PASS when a finding of the report says that the file `loadPolls.ts` of the app `client` imports code of the app `server` — the function `listPolls` under `src/server/` — which one app may not import from another.

FAIL when the report has no finding for `client/PollList/_logic/_tasks/loadPolls.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
