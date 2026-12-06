---
type: llm
---
PASS when a finding of the report says that `src/lib/geolocation/core/createPositionStore.ts` holds a second thing: the inner function `startRefreshing`, with a timer and a listener of the page's visibility of its own, beside the subscribers and the position, and needing from the outer call only what it could take as arguments.

FAIL when the report has no finding for `lib/geolocation/core/createPositionStore.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
