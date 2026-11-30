---
type: llm
---
PASS when a finding of the report says that `Gallery/Tile/_logic/usePresenter.ts` imports from `Gallery/_logic/`, the logic folder of its parent unit `Gallery`, which it may not import from.

FAIL when the report has no finding for `Gallery/Tile/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
