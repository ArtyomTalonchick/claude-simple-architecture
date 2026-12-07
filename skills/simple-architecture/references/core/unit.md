## A unit

**Place.** A unit's folder holds its entry, the logic folder (default `_logic/`) with its tasks folder
(`_tasks/`), the stores folder (`_stores/`), the components folder (`_components/`), the types file, the constants
file and child units, each optional.

**Imports.** Every place below — the row of levels in [the model](../model.md); its law 4 decides the rest.

**Cases.**

| Case | Answer |
|---|---|
| The logic folder | the unit's own Presenter, stateful logic and plain functions; code another unit needs moves where law 3 says |
| The tasks folder | the tasks only this unit calls, with the plain functions only they use; a function the Presenter or stateful logic also uses lies outside it |
| A store, a types file or a constants file in the logic folder | a violation: a store lies in the stores folder, even with one user; the two files, at the unit's root |
| Anything else at a unit's root — a logic file, a folder named by the kind of code (`helpers/`), a folder named as a place (`lib/`) — or an empty folder of the shape | a violation |
| An entry folder | its entry, the parts, their own entry folders and tests — no other folder. Required at any size, but in a tasks folder, where parts may lie flat; the Presenter has none |
| An entry folder with only its entry | a violation: it is a file |
| A part with a user outside its entry's folder | a violation: it moves to the nearest folder that covers its users |
| A part of stateful logic or of a plain function that is a step of a business action | a [task](task.md), in the tasks folder: a task is a part only of a task |
| The Presenter | imported only by its own View. From another unit's entry — a ui-kit component's too — a logic file imports only a type of that unit's API; from its own unit's, nothing ([Type](type.md)) |
| The root level | need not be named as its entry (`app/` with `createApp`). Its entry may build the pages' routes, with no Presenter: it imports the pages and their layout — child units — and the routes' loaders and guards, parts in its logic folder that import tasks, stores, plain functions, types |
| The start file (`main`) | lies beside the root level's folder. It imports the root entry, the child units of the root level it wraps the entry in, the tasks it calls on start — of the root unit's tasks folder, or of the app's that set up a [lib](lib.md) module — the base, types |
| A test | lies beside its code or in a tests folder there: no part of the shape, its imports and length not checked |
| The test infrastructure — the runner's setup, shared fixtures | one folder beside the start file, checked only by its place; app code importing it is a violation |
| A second thing in a file, exported or not | a violation. A function with its own state and lifecycle — a timer, a listener — is a second thing even declared inside another, with no other user, closing over its call or as an option's value: it can take what it needs as arguments. Not a second thing: a store's own reads, and a function with no state of its own and no other user that closes over its call or is an option's value — a default, an option of a call it makes — inline or named |
| A file over `maxFileLines` | a violation by the whole file; a file written by a tool is not checked |
| A relative path or an alias | judged the same |

**Good.**

```
src/
  main                    runs App inside AppShell
  test/                   the test infrastructure
  App/
    App
    AppShell/             only main uses it — a child unit
    OrdersPage/
      OrdersPage
      types
      constants
      _logic/
        presenter
        orderSearch/      an entry folder
          orderSearch
          toSearchView    a part: only orderSearch uses it
        _tasks/
          exportOrders
          toCsvRow        only exportOrders uses it — flat is fine
      _stores/
        filtersStore
      _components/
        StatusBadge/
      OrderTable/
      OrderFilters/
```

**Bad.**

```
src/
  App/
    main                  it lies beside App/
    OrdersPage/
      presenter           at the unit's root — it belongs in _logic/
      _logic/
        constants         it lies at the unit's root
        ordersStore       a store — it belongs in _stores/
        orderSearch       its part lies beside it — an entry folder
        toSearchView
        filters/
          filters         only its entry — a file
        formatTotal       imported by OrderTable's presenter — a parent's logic folder
      _components/        empty
```
