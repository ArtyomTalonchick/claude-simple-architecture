---
type: llm
---
PASS when a finding of the report says that `Profile/Profile.tsx` imports `Avatar` from inside the unit `Header`, which it may not import from.

FAIL when the report has no finding for `Profile/Profile.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
