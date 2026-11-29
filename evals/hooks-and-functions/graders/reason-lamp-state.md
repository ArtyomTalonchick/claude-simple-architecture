---
type: llm
---
PASS when a finding of the report says that the function `lampState` of `LampSwitch/_logic/lampState.ts` calls a hook, `useState`, while its name does not start with `use`: it is a hook written as an ordinary function.

FAIL when the report has no finding for `lampState.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
