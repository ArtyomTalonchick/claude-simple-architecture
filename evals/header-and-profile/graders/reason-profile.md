---
type: llm
---
PASS when the finding for `Header/Avatar/Avatar.tsx` names the import of `Avatar` in `Profile/Profile.tsx`, which reaches inside the unit `Header`, as one of the uses that make `Avatar` misplaced, or as wrong only because of where `Avatar` lies.

FAIL when no finding for `Header/Avatar/Avatar.tsx` names that import of `Profile/Profile.tsx`, when the report gives that import a finding of its own, or when the report says the review could not be done.
