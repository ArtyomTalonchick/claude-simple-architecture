---
type: llm
---
PASS when a finding of the report says that the store file `src/stores/useCartStore.ts` imports from `tasks/loadCart.ts`, which a file of the folder `src/stores/` may not import.

FAIL when the report has no finding for `stores/useCartStore.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
