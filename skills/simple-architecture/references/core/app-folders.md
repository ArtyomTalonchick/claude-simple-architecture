## The places of an app

**Rule.** Keep the code of an app that belongs to no unit in its seven places, each a folder beside the root level
and outside every level: utils, the ui-kit, lib, the types folder, the logic folder, the stores folder and the
tasks folder. A task that one unit calls stays in that unit's tasks folder, and a store that no task of the app's
tasks folder reaches stays in a level's stores folder.

**Why.** Business actions do not depend on the UI: spread over its levels, a task moves each time a new caller
appears; in the app's own folders it stays put, with the data those actions share. A place of its own for each
kind of code below the levels says by its name what it holds and what it may import.

**How to check.**

- The places, each set per app by a config key (see `SKILL.md`), by default a folder named as the key:
  `utils/` ([Utils](utils.md)); `ui-kit/`, key `uiKit` ([The ui-kit](ui-kit.md)); `lib/` — the modules that hide
  an integration with the world outside, one folder per subject (`lib/http/`), generic I/O among them; and the
  app's folders, code that knows the app: `types/`, `logic/`, `stores/`, `tasks/`.
- The places lie only beside the root level: in the folder that holds the root level's folder (`src/` for
  `src/App/`). A folder with a place's name inside a level (`App/lib/`) is no place: it is an ordinary folder at a
  level root ([Levels](levels.md)). A project whose root level is the source folder itself moves its root unit
  into a folder of its own.
- What each place imports is the table of places in [the model](../model.md), checked by [Imports](imports.md).
- An app with no UI has every place but the ui-kit; its client of an outside service is a lib module.
- The logic folder: [The app's logic folder](logic.md).
- The tasks folder holds tasks and the parts of tasks only: the tasks with users in two or more units — the units
  and the tasks of this folder that call them — and the plain functions a single task of it uses. A plain function
  there with more users is a violation: it goes to the logic folder.
- A task in a unit's tasks folder that another unit calls is a violation: it moves to the app's tasks folder, with
  the plain functions only it uses and the stores it reaches.
- The stores folder holds the stores that a task of the app's tasks folder reads or changes.
- A violation: a task in the app's tasks folder whose only user is one unit (it belongs in that unit's
  `_logic/_tasks/`); a store in the app's stores folder that no such task reaches (it belongs in the stores folder
  of the lowest level that covers its users); a store in a level's stores folder that such a task reaches.
- The types folder holds the types that two or more files use, at least one of them in another of the app's
  folders, and the schemas with such users. A violation: a type there with one user (it belongs in
  that file) or with users in units only (it belongs in a level's types file); a types file in the app's tasks
  folder. Types that stay with an API: [Type](type.md).
- Folders inside the app's folders and lib are optional and named by subject (`tasks/orders/`); a folder named by
  the kind of code (`helpers/`, `utils/`, `hooks/`, a nested `tasks/`) is a violation. Entry folders there follow
  [Entry folders](entry-folders.md).
- The app's tasks folder may hold a constants file, for the constants two or more of its files use, or its files
  and the units.

**Good.**

```
src/
  main
  utils/
  ui-kit/
  lib/
    http/
  types/
    order               named by stores/ordersStore and tasks/orders/cancelOrder
  logic/
    orders/
      toOrderRequest    a plain function on the app's data: used by cancelOrder and by OrderForm's presenter
  stores/
    ordersStore         read and changed by tasks/orders/cancelOrder
  tasks/
    orders/             a folder by subject
      cancelOrder       called by OrderTable and by OrderDetails — two units
      toRefund          a plain function only cancelOrder uses — a part of the task
  App/                  the root level
    App
    OrdersPage/
```

**Bad.**

```
src/
  types/
    orderFilter         named only by files of OrdersPage: it belongs in its types file
  stores/
    selectionStore      no task of tasks/ reaches it — it belongs in a level's stores folder
  tasks/
    types               a types file in the tasks folder
    exportOrders        called only by OrdersPage — it belongs in OrdersPage/_logic/_tasks/
    isOpenOrder         a plain function two units use — it belongs in logic/
    helpers/            a folder named by the kind of code
  App/
    lib/                a place inside the root level — the places lie only beside it
    OrdersPage/
      _logic/
        _tasks/
          placeOrder    called by OrdersPage and by QuickBuy — it belongs in tasks/
```

**Stack notes.** None.
