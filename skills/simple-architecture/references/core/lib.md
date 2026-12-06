## Lib

**Place.** Modules that hide an integration with anything outside the process — the platform's API, the app's
server, an outside service, an SDK — in the lib folder (default `lib/`) beside the root level. The test: the app
needs the result, not how it is got; code that reaches nothing outside is not lib, whatever package it wraps. A
module is a folder named by its subject: `index`, its only entry, `core/` and `adapters/`.

**Imports.** Types (in adapters only), utils — the row of lib in [the model](../model.md): no store, no task, no
level.

**Cases.**

| Case | Answer |
|---|---|
| `index` | re-exports what the module gives, its types among them; an import from outside past it is a violation |
| `core/` | general abilities under an interface of the module's own: nothing of the UI framework, nothing of the app's needs — it could move to another project as it is. It returns the raw answer |
| `adapters/` | code fitted to a need the app has, even before its first caller: stateful logic (loading, the error, a subscription), a function that joins core steps, a conversion of the raw answer to the app's shape — never a conversion no one asked for or a second shape of the same answer |
| An import between the two | adapters import the core; the core imports no adapter |
| A file beside `index` | a violation: the code lies in `core/` or `adapters/`, even one function. No empty folder: a module with no adapters is `index` and `core/` |
| What a module imports | also other lib modules, through their `index` |
| Who calls it | the meaning decides, not the I/O: an action of the app is a [task](task.md), which calls lib; a value from outside with no business meaning — the window size, the current address, a feature flag — a Presenter or stateful logic takes directly, through an adapter |
| The module of the app's own server | functions only, one per request; the app's code calls them in tasks, a lib module through `index`. A step that reads a store or calls a task — refreshing a session on a refused request — stays with the tasks and passes the token in |
| Getting a value from outside or sending one out — the network, a storage, geolocation, the window size, an SDK — outside lib | a violation |
| Acting on an element | the call on the UI's own element — focus, selection, measuring, finding it — stays in the UI; a general ability over any element — scrolling to its start — may be a lib core called with the element, by the test of `core/` |
| State that outlives a call: the last value of a subscription | a detail of the module, in its core or its stateful logic: not seen from outside, changed by the module only. It is no store; a value the app's code must change, a task puts into a store |

**Good.**

```
src/
  lib/
    window/
      index             re-exports windowSize
      core/
        watchWindowSize   subscribes to the platform's raw size
      adapters/
        windowSize      stateful logic: the size, kept up to date
    api/                the app's server
      index
      core/
        request         sends a request, returns the raw answer
      adapters/
        getOrders       one request: converts the answer to the Order type of types/
        postFavourite   one request
  tasks/
    favourites/
      addToFavourites   a task: calls postFavourite of lib/api, changes the store
  App/
    Sidebar/
      _logic/
        presenter       takes windowSize from lib/window — no business meaning
```

**Bad.**

```
src/
  lib/
    window/
      windowSize        beside index — belongs in adapters/
      core/
        watchWindowSize   imports adapters/windowSize — the core importing an adapter
    api/
      core/
        request         imports types/order and stores/sessionStore — the core knowing the app, lib importing
                        a store
  App/
    Sidebar/
      _logic/
        presenter       imports lib/window/adapters/windowSize — past index
                        calls postFavourite of lib/api — an action of the app: a task calls lib
        savedWidth      reads the platform's storage — outside lib
```
