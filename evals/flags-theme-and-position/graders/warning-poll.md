---
type: llm
---
PASS when the Warnings of the report say that `src/lib/flags/core/pollWhileVisible.ts`, which has nothing of the flags in it, is a general ability that would be a lib module of its own, with the flags module as adapters over it.

FAIL when the report has no such warning, or when it reports that file as a finding.
