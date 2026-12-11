## Plain function

**Kind.** Is it a computation, a change of UI state or an act on the screen — no business action, no I/O? It keeps
no state between calls.

**Imports.** Plain functions, stores, types; one that only the UI side uses, also tasks — the row of a plain
function in [the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| One that reaches the server, or reads or writes a storage directly | a violation: the call lies in [lib](lib.md) |
| One that a task imports, directly or through other plain functions | has nothing of the UI: it does not read or change the focus, the selection or the elements on the screen, starts no screen transition, imports nothing from the UI framework and calls no task |
| One that only the UI side uses: a Presenter, stateful logic, other such plain functions | may act on the screen, use the UI framework's API that is not stateful logic, and call a task as a Presenter does: await it and decide what the screen shows |
| A screen swap inside a screen transition that needs a task's change | calls the task, or takes its call as a callback; redoing the task's store changes itself is a violation |
| A function that subscribes to a screen event and removes its listener within the same call | a plain function of the UI side |
| A wrapper that delays or thins out calls — a debounce, a throttle — with its timer in the closure of the function it returns | a plain function: the caller makes it once and keeps it, and the handler calls it |

**Good.**

```
SearchPage/
  _logic/
    _utils/           optional — or all flat in _logic/
      formatPrice     number -> text
      showResults     screen and search stores changed inside a screen transition, then the caret
                      redrawn — UI state
      waitForResize   waits once for the next resize or a timeout, removing its listener
      goHome          calls the task clearSearch inside a screen transition
```

**Bad.**

```
SearchPage/
  _logic/
    getClientId     reads and writes the platform's storage — I/O: it goes to lib
    goHome          empties the search store itself inside the transition — redoes the task clearSearch
    _tasks/
      focusFirstError   called by placeOrder, moves the focus — a task acting on the screen through it
```
