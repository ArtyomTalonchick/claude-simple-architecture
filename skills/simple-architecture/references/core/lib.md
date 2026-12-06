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
| A core with no name, type or value of its module's subject, that does not reach that subject either — polling while the page is visible, in a module of feature flags | a **warning**: a lib module of its own, the subject's module adapters over it; a function reaching nothing outside, [utils](utils.md) |
| `adapters/` | code fitted to a need the app has, even before its first caller: stateful logic (loading, the error, a subscription), a function that joins core steps, a conversion of the raw answer to the app's shape — never a conversion no one asked for or a second shape of the same answer |
| An import between the two | adapters import the core; the core imports no adapter |
| A file beside `index` | a violation: the code lies in `core/` or `adapters/`. No empty folder: a module with no adapters is `index` and `core/` |
| What a module imports | also other lib modules, through `index` |
| Who calls it | the meaning, not the I/O: an action of the app is a [task](task.md), which calls lib; a value from outside with no business meaning — the window size, a feature flag — a Presenter or stateful logic takes through an adapter, with no task; an effect on its change may call one |
| The module of the app's own server | functions, one per request, called by tasks or by a lib module through `index`. Given the session on start, its core reads the token per request and shares one refresh among the requests refused meanwhile |
| A module set up on start | by a task of the app's tasks folder that the start file calls, with functions of the app — a read of the token, a refresh. It still imports no store and no task |
| A step the core runs that knows one endpoint's answer — a refused refresh turned into nothing | comes to the core as a function, an argument or part of the setup, and lies with who passes it: an adapter or a task |
| Reaching outside — the network, a storage, geolocation, the window size, an SDK | only in a core, of its own module or another's: in an adapter or outside lib, a violation |
| Acting on an element | the call on the UI's own element — focus, selection, measuring, finding it — stays in the UI; a general ability over any element — scrolling to its start — may be a lib core called with the element, by the test of `core/` |
| State that outlives a call: a subscription's last value, the running refresh | a detail of the module, in its core or its stateful logic: not seen from outside, changed by the module only. It is no store; a value the app's code must change, a task puts into a store |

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
        configureApi    takes the session from a task on start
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
      adapters/
        getOrders       sends its request itself — an adapter reaching outside
  App/
    Sidebar/
      _logic/
        presenter       imports lib/window/adapters/windowSize — past index
                        calls postFavourite of lib/api — an action of the app: a task calls lib
        savedWidth      reads the platform's storage — outside lib
```
