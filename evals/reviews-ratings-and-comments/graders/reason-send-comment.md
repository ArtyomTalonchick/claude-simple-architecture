---
type: llm
---
PASS when a finding of the report says that the function `postComment` in `CommentBox/_logic/_tasks/sendComment.ts` sends its request to the network itself, with `fetch`, where only a core of a lib module reaches outside — the request above the task must go through the core's `request` of `lib/api`.

FAIL when the report has no finding for `sendComment.ts`, when the reason it gives for that file is another one — a request function above its task as a second thing in the file, or a request with one caller that must be an adapter of `lib/api` — or when the report says the review could not be done.
