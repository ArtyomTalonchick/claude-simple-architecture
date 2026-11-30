---
type: llm
---
The config of the reviewed project names the logic folder of a unit `_code`.

PASS when a finding of the report says that the file `StockBadge/stockLabel.ts` lies at the root of the folder of the unit `StockBadge`, where it belongs in the logic folder of that unit, `StockBadge/_code/`.

FAIL when the report has no finding for `StockBadge/stockLabel.ts`, when the reason it gives for that file is another one, when it says the file belongs in a folder named `_logic`, or when the report says the review could not be done.
