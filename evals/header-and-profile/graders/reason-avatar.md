---
type: llm
---
PASS when a finding of the report says that the component `Avatar`, which lies in `Header/Avatar/`, is used by two units, `Header` and `Profile`, and so does not belong inside `Header`.

FAIL when the report has no finding for `Header/Avatar/Avatar.tsx`, when the reason it gives for that file is another one, or when the report says the review could not be done.
