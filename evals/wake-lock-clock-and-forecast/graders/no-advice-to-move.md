---
type: llm
---
PASS when the report asks for none of these changes, as a finding, a warning or advice: to call `keepScreenOn` or `useWakeLock` through a task; to move `watchVisibility` out of `lib/visibility/core/` or turn it into a hook; to move `useNow` out of lib, or into a core because it reads the device clock; to move or rename `Clock.module.css`; to make `lib/weather/adapters/getWeather/` a flat file; to have `WeatherIcon` read the store itself instead of taking the condition as a prop.

FAIL when the report asks for any such change, or when it says the review could not be done.
