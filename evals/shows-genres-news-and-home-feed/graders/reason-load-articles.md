---
type: llm
---
PASS when a finding of the report says that the `scenario` option of the task in `src/tasks/articles/loadArticles.ts` names who calls the task — its values are the news page and the feed of the home page — not what the task does.

FAIL when the report has no finding for `tasks/articles/loadArticles.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
