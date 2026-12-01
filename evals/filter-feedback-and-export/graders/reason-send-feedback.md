---
type: llm
---
PASS when a finding of the report says that the function `sendFeedback` of `Feedback/_logic/useFeedbackForm/sendFeedback.ts` is a business action — it sends the feedback to the server — that lies outside the tasks folder of the unit.

FAIL when the report has no finding for `sendFeedback.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
