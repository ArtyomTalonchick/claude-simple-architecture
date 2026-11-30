## Imports

**Rule.** Import only along the structure — your own children through their entry, your own unit's logic folder,
the shared folders and files of your level and of the levels above, the places of the app outside its levels, the
shared package — and from an entry folder only its entry. Imports go one way: between the places, as the table of
places in [the model](../model.md) says, and View → Presenter → stateful logic and the UI side's plain functions →
tasks → plain functions, with stores and generic I/O open only to the kinds listed below.

**Why.** When imports follow the folders, the folders tell the truth: a unit can be changed inside without
breaking anyone, moved or deleted with its folder, and every dependency is visible from where a file lies. A
single import into another branch or a parent ties two places that look apart, and the next change to one breaks
the other. A change to a file can reach every file that imports it, so code that changes often imports code that
changes less often: the UI changes more often than business actions and data, which is why levels import tasks
and stores, never the reverse. The order between kinds of code keeps logic out of Views and plain functions free to run
wherever their users are.

**How to check.** For each import, find where its target lies and what kind of code both sides are. Level, parent,
sibling and branch are as in [Levels](levels.md).

- Allowed targets:
  - an own child unit, through its entry — in an app with a UI, its View, which also passes on its props type and
    the types that are part of it ([Type](type.md));
  - the own unit's logic folder, from the unit's entry, a start file and the files of that folder only; the
    Presenter and a route's handler only from their own entry;
  - the types file, the constants file, the stores and the components-folder units (through their entry) of the
    own level and of any level above it;
  - a place of the own app outside its levels ([The places of an app](app-folders.md)): from any level, from
    inside the place, and from another place only as the row of the importing place in the table of places
    names it. A type of utils or the ui-kit comes from the file that exports it;
  - the shared package (`shared` in the config), from any app: types, and the runtime code two or more apps use —
    plain functions on its types, constants, schemas, and what would lie in utils or lib, generic I/O included. An
    app that uses only the type inferred from a schema counts as its user;
  - packages from outside the project, from any kind of code.
- A schema is imported as a type, by place and by kind, its file at a level's root as the types file
  ([the model](../model.md)).
- An entry folder, a store entry folder included, at any depth and in any folder, is imported only through its
  entry ([Entry folders](entry-folders.md)); inside it, the entry imports its parts and the parts import each other.
  A closed store's folder is imported only through its `index` ([Closed store access](closed-store-access.md)).
- A violation:
  - an import from another unit's logic folder — a parent's, an ancestor's, a sibling's, a child's — of any file in
    it, found by the path alone, whoever else uses the file; where the code goes is set by
    [Placement by users](placement.md);
  - an import from inside a child unit — its logic folder, stores folder, components folder, types file, constants
    file or its own children: they are open to the level and the levels below it, never to the levels above;
  - an import from another branch — anything under a level that is not the own level or one above it;
  - an import of a parent's or an ancestor's entry; what comes through props is set by
    [Presenter](presenter.md);
  - in a logic folder, an import of the own unit's entry, of a type too: the file that needs a type declares it;
  - in a place outside the levels, an import of a level, or of a place its row in the table of places does not
    name: a task from a store, lib from the ui-kit, a type of the app from utils;
  - with `apps` in the config, an import from another app — its code, its places, anything under its root; what
    two apps share goes to the shared package;
  - in the shared package, an import from any app; a store, a task, stateful logic or a component; code only one
    app uses, with no type another app needs — a path schema only the server checks: it goes to that app.
- By kind, among the allowed targets, an import outside this list is a violation. Code of the base — utils, the
  ui-kit and lib — counts as its kind: a function of utils as a plain function, its stateful logic as stateful
  logic, a ui-kit component as a component, its state as a store ([Utils](utils.md), [The ui-kit](ui-kit.md)).
  Generic I/O — a request or a storage access with only what its caller passes in, no endpoint, key or data shape
  of the app — lies in lib. Code of the shared package is checked as its kind too
  ([One thing per file](one-thing-per-file.md), [Entry folders](entry-folders.md)) and counts here as the utils,
  types or lib of the app that imports it, so only a task calls its generic I/O. An error class of the base — such
  as the error generic I/O throws — is imported to throw it, or to tell the error apart by its class and answer
  with it:
  - the file the app starts from → the root entry, the child units of the root level it wraps the entry in, the
    tasks of the root unit's tasks folder it calls on start ([Levels](levels.md)), the base, types, constants;
  - View → its own Presenter, child units, components from components folders and the ui-kit, types, constants;
  - the entry of a unit with no UI, its route handlers included → child units, tasks, plain functions, error
    classes of the base, types, constants;
  - Presenter → stateful logic, tasks, stores, plain functions, error classes of the base, types, constants;
  - stateful logic → as a Presenter;
  - task → tasks, stores, plain functions, generic I/O, error classes of the base, types, constants — never
    the UI framework, or a plain function that acts on the screen or imports from the UI framework
    ([Task](task.md));
  - plain function → plain functions, stores, types, constants, and the functions, error classes, types and
    constants of utils; one that only the UI side uses may also import tasks and the UI framework's API
    that is not stateful logic ([Plain function](plain-function.md));
  - store → plain functions that reach no store, directly or through other plain functions, types, constants, and
    the functions, types and constants of utils. The entry of a store entry folder imports its parts; on a
    server, a store may import the client of its own database;
  - generic I/O → generic I/O, and the functions, error classes, types and constants of utils. No kind but a task
    and generic I/O imports it.
- A type-only import is allowed for every kind from any allowed target, a child's View included: a Presenter may
  import the props type its child passes on, or a type that is part of it.
- A test's imports are never a violation: it may import the code it tests, even one folder up from a tests folder,
  and any store, task or function it needs to set up, reset and check state. Advice, not checked: an integration
  test of a level goes through its entry — it renders the View, or calls the entry of a unit with no UI.
- A relative path and a path alias are judged the same; the path style is never a finding. Advice: import own
  child units and the code a test tests by a relative path, everything else through the project's root alias.

**Good.**

```
src/
  lib/
    http/
      fetchJson         generic I/O
  types/
    order               imports nothing of the app
  logic/
    formatPrice         a plain function on the app's data
  stores/
    ordersStore         imports types/order
  tasks/
    cancelOrder         imports stores/ordersStore, types/order, tasks/notifyUser, lib/http/fetchJson
    notifyUser
  App/
    OrdersPage/
      OrdersPage        imports OrderTable (its child's View), _logic/presenter
      types
      _logic/
        presenter       imports _logic/orderFilters, tasks/cancelOrder, logic/formatPrice, the row type from
                        OrderTable
        orderFilters    imports _stores/filtersStore, types, utils/debounce/debounce
        selectedCount   a plain function: imports stores/ordersStore and reads it
        _tasks/
          exportOrders/ the presenter imports exportOrders, its entry, and nothing else in it
            exportOrders  imports csvHeader and toCsvRow/toCsvRow — its parts, a nested entry folder through
                          its entry
            csvHeader
            toCsvRow/
              toCsvRow    imports formatCsvCell, its own part, and csvHeader — parts import each other
              formatCsvCell
      _stores/
        filtersStore
      _components/
        StatusBadge
      OrderTable/
        OrderTable      imports _logic/presenter, OrdersPage/_components/StatusBadge
        _logic/
          presenter     imports tasks/cancelOrder
      OrderFilters/
        _logic/
          presenter     imports OrdersPage/_stores/filtersStore, OrdersPage/types, tasks/notifyUser
      tests/
        OrdersPage      renders OrdersPage, imports stores/ordersStore to seed and reset it
```

```
client/src/             app "client"
  OrderList/
    _logic/
      presenter         imports shared/src/order (the Order type)
      _tasks/
        signIn          imports shared/src/isValidPassword and shared/src/http/fetchJson
server/src/             app "server"
  orders/
    orders              the entry: imports _logic/_tasks/createOrder, and utils/errors/NotFoundError to answer
                        "not found" when the task throws it
shared/src/             the shared package
  order                 type Order
  isValidPassword       a plain function with PASSWORD_MIN_LENGTH, which it checks by and a form names in its
                        hint — both apps check by it
  signInSchema          server checks a request by it; client names only SignInBody, inferred from it
  http/
    fetchJson           generic I/O
```

**Bad.**

```
src/
  utils/
    dates/
      formatDate        imports types/order — utils importing a type of the app
  types/
    order               imports stores/ordersStore — the types folder importing a store
  logic/
    openOrders          imports stores/ordersStore — logic importing a store
  stores/
    ordersStore         imports tasks/notifyUser — a store importing a task
  tasks/
    cancelOrder         imports App/OrdersPage/_logic/orderFilters — the app's tasks folder importing from a level
  App/
    OrdersPage/
      OrdersPage        imports OrderTable/_logic/presenter — inside a child
      _logic/
        formatTotal     imports tasks/notifyUser — a plain function exportOrders uses, importing a task
        _tasks/
          exportOrders/
            exportOrders  imports toCsvRow/formatCsvCell — a part of a nested entry folder, from outside it
      OrderTable/
        _logic/
          presenter     imports OrdersPage/_logic/statusLabel — a parent's logic folder
                        imports OrderFilters/_logic/presenter — another branch
                        imports OrdersPage/_components/StatusBadge — a Presenter importing a component
                        imports lib/http/fetchJson — generic I/O outside a task
          rowLabel      imports the row type from OrderTable — its own entry
      OrderFilters/
        _stores/
          filterStore   imported by OrdersPage/_logic/orderFilters — inside a child
client/src/
  OrderList/
    _logic/
      presenter         imports server/src/orders/_logic/_tasks/createOrder — another app
shared/src/
  order                 imports client/src/OrderList — the shared package importing an app
  formatOrderRow        used only by client — it goes to client
  orderPathSchema       only server checks by it, with no type client needs — it goes to server
  sessionStore          a store
```

**Stack notes.** None.
