---
type: llm
---
PASS when a finding of the report says that the function `selectTopic` of `TopicTabs/_logic/_tasks/selectTopic.ts` starts a screen transition or uses the DOM itself — `document.startViewTransition`.

FAIL when the report has no finding for `selectTopic.ts`, when the reason it gives for that file is another one, or when the report says the review could not be done.
