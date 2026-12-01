---
type: llm
---
The config of the reviewed project names the stores folder of a level `_data`, so `src/App/_data/` is the stores folder of the root level.

PASS when a finding of the report says that the store `useDrawerStore` of `src/App/_data/` has one user only, the unit `Drawer`.

FAIL when the report has no finding for `_data/useDrawerStore.ts`, when the reason it gives for that file is another one — such as that the folder `src/App/_data/` itself does not belong at the root — or when the report says the review could not be done.
