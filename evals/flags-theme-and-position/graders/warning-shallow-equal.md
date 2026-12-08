---
type: llm
---
PASS when the Warnings of the report say that `src/lib/flags/core/isShallowEqual.ts`, a function that reaches nothing outside and has nothing of the flags in it, belongs in a lib module of its own.

FAIL when the report has no such warning, or when it reports that file as a finding.
