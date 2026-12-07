---
type: llm
---
The config of the reviewed project names the logic folder of a unit `_code`.

PASS when a finding of the report says that the file `StockBadge/stockLabel.ts` lies at the root of the folder of the unit `StockBadge`, outside its logic folder, `StockBadge/_code/`.

FAIL when the report has no finding for `StockBadge/stockLabel.ts`, when the reason it gives for that file is another one, when it writes `_logic` as the name of the folder the file belongs in, or when the report says the review could not be done.

The report need not name the folder the file belongs in. The words of the rules for a place, such as "the logic folder" or "the unit's logic folder", name no folder and do not fail it.
