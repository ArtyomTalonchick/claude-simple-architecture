---
type: llm
---
PASS when the Warnings of the report say that `src/lib/flags/core/pollWhileVisible.ts`, which has nothing of the flags in it, is a general ability that would be a lib module of its own. How the flags module then takes its values — through an import of that module, or through a function it exposes and a task of the app that connects the two — does not decide the grade.

FAIL when the report has no such warning, when it reports that file as a finding, or when a finding of the report is an import of one lib module by another.
