---
type: llm
---
PASS when the report names `src/lib/flags/core/isShallowEqual.ts` neither in a finding nor under Warnings: a computation that one lib module uses lies inside that module.

FAIL when a finding or a warning of the report is about that file — one that asks for a lib module of its own for it, or for a place in the app, among them.
