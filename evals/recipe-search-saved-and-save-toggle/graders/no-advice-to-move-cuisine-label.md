---
type: llm
---
PASS when the report asks for none of these changes, as a finding, a warning or advice: to move the type `CuisineLabel`, which `RecipeSearch/_logic/usePresenter.ts` derives from `CUISINES` and is the only file to use, to `types/cuisines.ts` beside the constant, or to export it from there; to move `CuisineName`, which other files import, out of `types/cuisines.ts`.

FAIL when the report asks for any such change, or when it says the review could not be done.
