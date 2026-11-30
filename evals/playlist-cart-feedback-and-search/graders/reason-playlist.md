---
type: llm
---
PASS when a finding of the report says that the `next` handler of `Playlist/_logic/usePresenter.ts` checks data read from the store — `index < tracks.length - 1` — to decide whether to call `playTrack`, a check that belongs in the function it calls.

FAIL when the report has no finding for `Playlist/_logic/usePresenter.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
