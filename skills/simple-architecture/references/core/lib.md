## Lib

**Place.** Modules that hide an integration with anything outside the app — the platform's API, the app's server,
an outside service, an SDK — in the lib folder (default `lib/`) beside the root level. The test: the app needs the
result, and how it is got does not matter to it. A module is a folder named by its subject, with `index` as its
only entry, `core/` and `adapters/`.

**Imports.** Types (in adapters only), utils — the row of lib in [the model](../model.md): no store, no task, no
level.

**Cases.**

| Case | Answer |
|---|---|
| `index` | re-exports what the module gives, its types among them; an import from outside of anything past it is a violation |
| `core/` | general abilities under an interface of the module's own: nothing of the UI framework, nothing of the app's needs — it could move to another project as it is. It returns the raw answer |
| `adapters/` | code fitted to a need the app has, not ahead of one: stateful logic (loading, the error, a subscription), a function that joins core steps, a conversion of the raw answer to the app's shape |
| An import between the two | adapters import the core; the core imports no adapter |
| A file beside `index` | a violation: a module's code lies in `core/` or `adapters/`, even one function. No empty folder is made: a module with no adapters is `index` and `core/` |
| What a module imports | utils and other lib modules through their `index`; its adapters also the app's types folder, its core never |
| Who calls it | the meaning decides, not the I/O: an action of the app is a [task](task.md), and the task calls lib; a value from outside with no business meaning — the window size, the current address, a feature flag — a Presenter or stateful logic takes directly, through an adapter |
| The module of the app's own server | functions only, one per request; the app's code calls them in tasks, a lib module through `index`. A step that reads a store or calls a task — refreshing a session on a refused request — stays with the tasks and passes the token in |
| Getting a value from outside the app or sending one out — the network, a storage, geolocation, a subscription to the window size, an SDK — outside lib | a violation |
| Acting on an element the UI itself owns: focus, scroll, selection, measuring its own element | the UI's work, not lib's |
| State that outlives a call: the last value of a subscription | a detail of the module, in its core or in an adapter that is stateful logic: not seen from outside, changed by the module only. It is no store; a value the app's code must change, a task puts into a store of the app |

**Good.**

```
src/
  lib/
    window/
      index             re-exports windowSize
      core/
        watchWindowSize   subscribes to the platform, calls back with the raw size
      adapters/
        windowSize      stateful logic: the size now, kept up to date
    api/                the app's server
      index
      core/
        request         sends a request, returns the raw answer
      adapters/
        getOrders       one request: converts the answer to the Order type of types/
        postFavourite   one request
  tasks/
    favourites/
      addToFavourites   a task: calls postFavourite of lib/api, then changes the store
  App/
    Sidebar/
      _logic/
        presenter       takes windowSize from lib/window — a value with no business meaning
```

**Bad.**

```
src/
  lib/
    window/
      windowSize        beside index — it belongs in adapters/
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
        savedWidth      reads the platform's storage — a value from outside, outside lib
```
