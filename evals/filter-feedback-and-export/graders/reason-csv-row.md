---
type: llm
---
PASS when a finding of the report says that the function `toCsvRow` of `ReportExport/_logic/_utils/toCsvRow.ts` is used only by the function `exportReport` of the tasks folder.

FAIL when the report has no finding for `ReportExport/_logic/_utils/toCsvRow.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
