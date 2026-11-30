---
type: llm
---
PASS when a finding of the report says that `useSendFeedback` of `Feedback/_logic/_tasks/useSendFeedback.ts` is a hook — it is named `use…`, calls `useState` or imports from `react` — and so does not belong in the folder `_tasks/`.

FAIL when the report has no finding for `useSendFeedback.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
