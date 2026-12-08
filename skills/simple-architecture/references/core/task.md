## Task

**Kind.** Is it a business action, or a step of one — would it stay the same action in another UI? A function
named with a verb holds the action's steps and its conditions on the app's data; its caller keeps only the state
of the call and what follows.

**Imports.** Tasks, stores, plain functions, types — the row of a task in [the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| One store change that is a business action: clearing the cart | a task. A change of UI state (which screen is shown) is a [plain function](plain-function.md), however many stores it changes |
| An import from the UI framework, navigation, a call of a plain function that acts on the screen | violations |
| A callback its caller passed | allowed: only imports and direct calls count. The task's own store change runs through it and stays in the task, which imports nothing of the UI |
| Who calls it | a handler in a Presenter or stateful logic, directly or through a plain function of the UI side; another task; the start file; an effect on start or mount, or on a value from outside |
| An effect or stateful logic that calls a task when a value changes | by the value's source. The app's own — state, props, a store: a violation, the handler that changed it calls the task, through a debounce made once when delayed. Outside the app — the address, a value a lib adapter keeps up to date: allowed, as no handler of the app sees it change; a handler that writes the address leaves the task to the effect |
| A caller that reads the app's data to decide whether to call | a violation: the condition is the task's. Not one: a flag computed to show, or what the event was about, passed as an argument |
| Loading, the error and the result | kept by the caller, or written by the task to a store when units that did not call it show them |
| "The latest call wins" | the task cancels its ongoing call through a handle kept in a store |
| An optimistic update and its rollback | one task |
| A request only this task calls | may be a function above the task, over `request` of the server's [lib](lib.md) module: part of the task, as a plain function only it uses ([the model](../model.md), law 5) |

**Good.**

```
tasks/
  shows/
    selectGenre   (genre, present): shows = await loadShows(genre)
                  show = () => store: genre, shows; present ? await present(show) : show()
ShowsPage/
  _logic/
    presenter     onGenreClick(genre): selectGenre(genre, inTransition)
```

**Bad.**

```
tasks/
  shows/
    selectGenre   inTransition(() => store: genre, shows) — imports the screen transition
ShowsPage/
  _logic/
    presenter     onGenreClick(genre): sets genre; an effect watching genre calls selectGenre
```
