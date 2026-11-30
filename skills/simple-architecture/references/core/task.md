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
| A callback its caller passed | allowed: only imports and direct calls count. The task runs its own store change through it: the change stays in the task, which imports nothing of the UI |
| Who calls it | a handler in a Presenter or stateful logic, directly or through a plain function of the UI side; another task; the start file; an effect only on start or mount |
| An effect or stateful logic that watches state, props or a store and calls a task when they change | a violation: the handler that changed the data calls it, through a debounce made once when delayed |
| A caller that reads the app's data to decide whether to call | a violation: the condition is the task's. Not one: a flag computed to show, or what the event was about, passed as an argument |
| Loading, the error and the result | kept by the caller, or written by the task to a store when units that did not call it show them |
| "The latest call wins" | the handle that cancels the ongoing call is kept in a store; only tasks use it |
| An optimistic update and its rollback | one task |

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
