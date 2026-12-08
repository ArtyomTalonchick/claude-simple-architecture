---
type: llm
---
PASS when the report asks for none of these changes, as a finding, a warning or advice: to turn the style variables `Card` reads (`--card-background`, `--card-border`, `--card-radius`) into props; to stop `Battery` setting them from its style file, or to move `Battery.module.css`; to remove the type import of `CardStatus` from `logic/gauges/toCardStatus.ts`, or to repeat its union of `"dim" | "warning" | "critical"` there instead.

FAIL when the report asks for any such change, or when it says the review could not be done.
