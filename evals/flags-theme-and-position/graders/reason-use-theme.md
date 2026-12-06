---
type: llm
---
PASS when a finding of the report says that `src/lib/theme/adapters/useTheme.ts`, an adapter, reads the platform's storage itself (`localStorage.getItem`) and not through a core of its module or of another lib module.

FAIL when the report has no finding for `lib/theme/adapters/useTheme.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
