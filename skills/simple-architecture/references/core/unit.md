## A unit

**Place.** A unit's folder holds its entry, the logic folder (default `_logic/`) with its tasks folder
(`_tasks/`) and plain functions folder (`utils/`), the stores folder (`_stores/`), the components folder
(`_components/`), the types and constants files and child units, each optional. The View's style file beside it is
part of the View.

**Imports.** Every place below — the row of levels in [the model](../model.md); its law 4 decides the rest.

**Cases.**

| Case | Answer |
|---|---|
| The logic folder | the unit's own Presenter, stateful logic and plain functions; code another unit needs moves where law 3 says. The plain functions may all lie in the plain functions folder instead, each a file or an entry folder, with nothing else; another folder named by the kind of code (`helpers/`) is a violation |
| The tasks folder | the tasks only this unit calls, with the plain functions only they use; a function the Presenter or stateful logic also uses lies outside it |
| A store, a types file or a constants file in the logic folder | a violation: a store lies in the stores folder, even with one user; the two files, at the unit's root |
| Anything else at a unit's root — a logic file, a folder named by the kind of code (`helpers/`), a folder named as a place (`lib/`) — or an empty folder of the shape | a violation |
| An entry folder | its entry — named as the folder or `index`, never both — the parts, their own entry folders and tests — no other folder. Required at any size, but in a tasks folder, where parts may lie flat; the Presenter has none |
| An entry folder with only its entry | a violation: it is a file |
| A part with a user outside its entry's folder | a violation: it moves to the nearest folder that covers its users |
| A part of stateful logic or of a plain function that is a step of a business action | a [task](task.md), in the tasks folder: a task is a part only of a task |
| The Presenter | imported only by its own View. From another unit's entry — a ui-kit component's too — a logic file imports only a type of that unit's API; from its own unit's, nothing ([Type](type.md)) |
| The root level | need not be named as its entry (`app/` with `createApp`). Its entry may build the pages' routes, with no Presenter: it imports the pages and their layout — child units — and the routes' loaders and guards, parts in its logic folder that import tasks, stores, plain functions, types |
| The start file (`main`) | lies beside the root level's folder. It imports the root entry, the child units of the root level it wraps the entry in, the tasks it calls on start — of the root unit's tasks folder, or of the app's that set up a [lib](lib.md) module — the base, types |
| A test | lies beside its code or in a tests folder there: no part of the shape, its imports and length not checked |
| The test infrastructure — the runner's setup, shared fixtures | one folder beside the start file, checked only by its place; app code importing it is a violation |
| A second thing in a file, exported or not | a violation: a second View, Presenter, piece of stateful logic, task, store or schema; a function another file imports that is not what the file is named for; a file of unrelated functions (`helpers`); a function with its own state and lifecycle — a timer, a listener — even declared inside another or as an option's value: it can take what it needs as arguments |
| A plain function with no other user, above or inside the one that uses it, an option's value among them | part of that thing, inline or named; so are a store's own reads |
| Functions of one purpose — `getToken` and `setToken` | one thing, in a file named by their common noun (`token`) |
| A file over `maxFileLines` | a violation by the whole file: its functions move out, and the thing becomes an entry folder with its parts; a file written by a tool is not checked |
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
          orderSearch     its entry — or index
          toSearchView    a part: only orderSearch uses it
        pageSize          getPageSize and setPageSize
        _tasks/
          exportOrders    toFileName above it: only it uses it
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
      presenter           it belongs in _logic/
      _logic/
        constants         it lies at the unit's root
        ordersStore       it belongs in _stores/
        orderSearch       its part lies beside it — an entry folder
        toSearchView
        filters/
          filters         only its entry — a file
        statuses/
          statuses        beside index — two entries
          index
          toLabel
        formatTotal       imported by OrderTable's presenter — a parent's logic folder
        helpers           unrelated functions
        functions/        named by the kind of code
        sortOrders        also exports byDate, which orderSearch imports
      _components/        empty
```
