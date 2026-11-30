---
type: llm
---
The config of the reviewed project sets `storeAccess` to `closed`.

PASS when a finding of the report says that `toggleSidebarInStore` in `writes.ts` of `sidebarStore` calls the server — the `fetch` — which is more than a change of the data of its own store.

FAIL when the report has no finding for `sidebarStore/writes.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
