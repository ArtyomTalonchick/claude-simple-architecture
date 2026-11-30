---
type: llm
---
The config of the reviewed project sets `storeAccess` to `closed`.

PASS when a finding of the report says that `sendFeedback` in `FeedbackForm/_logic/_tasks/sendFeedback.ts` calls the hook `useFeedbackText`, which subscribes to the store, where such a function may only read the store once, with `getFeedbackText`.

FAIL when the report has no finding for `FeedbackForm/_logic/_tasks/sendFeedback.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
