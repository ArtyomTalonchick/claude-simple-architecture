---
type: llm
---
PASS when a finding of the report says that `useCountdown` of `Countdown/_logic/_tasks/useCountdown.ts` is a hook — it calls `useState` and `useEffect` — and so does not belong in the folder `_tasks/`: its place is the folder `_logic/` outside it.

FAIL when the report has no finding for `useCountdown.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
