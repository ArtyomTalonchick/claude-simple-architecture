## Plain function

**Kind.** Is it a computation, a change of UI state or an act on the screen — no business action, no I/O? It keeps
no state between calls: a util or a UI function.

**Imports.** A util: utils, types. A UI function: plain functions, stores, tasks, types — their rows in
[the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| One that reaches the server, or reads or writes a storage directly | a violation: the call lies in [lib](lib.md) |
| A util | one definition wherever it lies: only its users differ. What it needs of a store comes as an argument |
| A computation with a name in a Presenter, stateful logic or a task — a filter with a sort, a chain of derived values, page arithmetic, a label chosen by several conditions — or one repeated in two or more files | reported **advice**: one util, placed by its users; above its user only in a very short file. A lone simple ternary or template string: none |
| A UI function | only the UI side uses it — a Presenter, stateful logic, other UI functions: it may reach a store, act on the screen, use the UI framework's API that is not stateful logic, and call a task as a Presenter does — await it and decide what the screen shows. Never among the utils |
| A function a task calls that reaches a store | a step of the [task](task.md) |
| A screen swap inside a screen transition that needs a task's change | calls the task, or takes its call as a callback; redoing the task's store changes itself is a violation |
| A function that subscribes to a screen event and removes its listener within the same call | a UI function |
| A wrapper that delays or thins out calls — a debounce, a throttle — with its timer in the closure of the function it returns | a plain function: the caller makes it once and keeps it, and the handler calls it |

**Good.**

```
SearchPage/
  _logic/
    _utils/
      formatPrice     number -> text
    showResults     screen and search stores changed inside a screen transition, then the caret
                    redrawn
    waitForResize   waits once for the next resize or a timeout, removing its listener
    goHome          calls the task clearSearch inside a screen transition
```

**Bad.**

```
SearchPage/
  _logic/
    getClientId     reads and writes the platform's storage: it goes to lib
    goHome          empties the search store itself inside the transition — redoes the task clearSearch
    formatPrice     a util — belongs in _utils/
    _utils/
      showResults   a UI function
    _tasks/
      focusFirstError   called by placeOrder, moves the focus — a task acting on the screen through it
```
