---
type: llm
---
PASS when a finding of the report says that `src/App/Wishlist/_logic/usePresenter.ts` has an effect that watches `openListId` of the wishlist store and calls the task `loadListItems` when it changes, where the task `addList` that writes `openListId`, or the handler that calls it, should run the load itself.

FAIL when the report has no finding for `App/Wishlist/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
