---
type: llm
---
PASS when the report asks no unit to move its utils: it does not ask to move the utils of `PriceList/_logic/_utils/` or of `TagFilter/_logic/_utils/` out of that folder, nor to move the stateful logic of `TagFilter/_logic/` into it — not as a finding, a warning or advice.

FAIL when the report asks for any such move, or when it says the review could not be done.
