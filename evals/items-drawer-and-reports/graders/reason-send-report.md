---
type: llm
---
The config of the reviewed project sets `src/actions` as the folder of the functions that two or more units call, and names the folder of the functions one unit calls `_jobs`, inside the unit's folder `_code`.

PASS when a finding of the report says that the function `sendReport` of `src/actions/reports/sendReport.ts` is called by one unit only, `ReportButton`, and belongs in the folder of that unit.

FAIL when the report has no finding for `actions/reports/sendReport.ts`, when the reason it gives for that file is another one, when it says the file belongs in a folder named `_logic` or `_tasks`, or when the report says the review could not be done.
