---
type: llm
---
PASS when a finding of the report says that the handler of `POST /:showId/toggle` in `favorites/favorites.ts` joins two tasks by a condition on the app's data — it asks `hasFavorite`, then calls `removeFavorite` or `addFavorite` — an order of business steps that is a task.

FAIL when the report has no finding for `favorites/favorites.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
