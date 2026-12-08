## Lib

**Place.** Modules by subject — dates, the window size, the app's server — in the lib folder (default `lib/`)
beside the root level, each a folder with `index`, its only entry.

**Imports.** Lib, types (in adapters only) — the row of lib in [the model](../model.md): other modules through
their `index`; no store, no task, no level.

**Cases.**

| Case | Answer |
|---|---|
| `index` | re-exports what the module gives, its types among them, each type exported by the file it belongs to: a module has no types file |
| The parts beside `index` | `core/` and `adapters/`, neither required, no empty folder. A module that reaches nothing outside may instead hold files of one kind — plain functions, or stateful logic; any other file beside `index` is a violation |
| `core/` | general abilities under an interface of the module's own: nothing of the UI framework, nothing of the app's needs — it could move to another project as it is, a subscription to the platform too. It returns the raw answer |
| A core with no name, type or value of its module's subject, that does not reach that subject either — polling while the page is visible, in a module of feature flags | a **warning**: a lib module of its own, the subject's module adapters over it |
| `adapters/` | code fitted to a need the app has, even before its first caller: stateful logic (loading, the error, a subscription), a function that joins core steps, a conversion of the raw answer to the app's shape — never a conversion no one asked for or a second shape of the same answer |
| A file in `adapters/` with parts only it uses | an entry folder, by law 2 of [the model](../model.md); flat while it has none |
| An import of the app — a level, the start file, another place but lib; a type outside `adapters/` | a violation |
| A dependency by key: a text or a service looked up by a name defined outside lib | a violation, as an import is |
| Code outside `adapters/` that knows the app by meaning — named after or shaped by a domain entity — with no import of the app | a violation: app code, placed by its users ([the model](../model.md), law 3) |
| Who calls it | the meaning, not the I/O ([the model](../model.md), law 4); a value from outside — the window size — comes through an adapter, with no task; an effect on its change may call one. An act on the platform that returns nothing — a screen wake lock — is called through an adapter of stateful logic when tied to a screen's lifetime, by a task when one-off |
| Stateful logic that runs an action of the app | takes the [task](task.md) as an argument and runs it from a handler it returns or once on start, never because a value changed |
| The module of the app's own server | its core's `request` — the token, a refresh, a retry — and a function per request over it: in `adapters/`, called by tasks or by a lib module through `index`, fit for a request with many callers; or, with one caller, above that [task](task.md), over `request` from `index`, which then exports it. Only the endpoint, the params and the answer's shape move; the core stays. Given the session, its core reads the token per request and shares one refresh among the requests refused meanwhile |
| The app's data a module needs — the token, the user | recommended: a task of the app's tasks folder, called by the start file, sets the module up with functions of the app — a read of the token, a refresh. Allowed: a unit with an empty [View](view.md) (`TokenListener`) whose effect hands a store value to the module's setter. A value the module changes — a refreshed token — returns through a callback the app passed in. Lib imports no store and no task |
| A step the core runs that knows one endpoint's answer — a refused refresh turned into nothing | comes to the core as a function, an argument or part of the setup, and lies with who passes it: an adapter or a task |
| Reaching outside — the network, a storage, geolocation, the window size, an SDK | only in a core, of its own module or another's: in an adapter or outside lib, a violation. Wrapping a package, however heavy — a hash over the runtime's crypto, a framework — is not reaching outside, nor is reading the device clock; a ticking timer is stateful logic |
| Acting on an element | the call on the UI's own element — focus, selection, measuring, finding it — stays in the UI; a general ability over any element — scrolling to its start — may be a lib core called with the element |
| State that outlives a call: a subscription's last value, the running refresh | a detail of the module, in its core or stateful logic: not seen from outside, changed by the module only. It is no store; a value the app's code must change, a task puts into a store |

**Good.**

```
src/
  lib/
    dates/              reaches nothing outside: index and plain functions
      index             re-exports formatDate and DateStyle
      formatDate        exports DateStyle, the type of its argument
    window/
      index             re-exports windowSize
      core/
        watchWindowSize   subscribes to the platform's raw size
      adapters/
        windowSize      stateful logic: the size, kept up to date
    api/                the app's server
      index             re-exports request and the adapters
      core/
        request         sends a request, returns the raw answer
      adapters/
        configureApi    takes the session from a task on start
        getOrders       one request: converts the answer to the Order type
        postFavourite   one request
  tasks/
    favourites/
      addToFavourites   a task: calls postFavourite, changes the store
    reviews/
      submitReview      postReview above it, over request: its one caller
  App/
    Sidebar/
      _logic/
        presenter       takes windowSize from lib/window — no business meaning
```

**Bad.**

```
src/
  lib/
    dates/
      formatDate        imports the Order type outside adapters/ — lib importing the app
    orders/
      formatOrderNumber   no import, but knows order numbers — app code
    helpers/            a module named by the kind of code
    window/
      windowSize        beside index and core/ — belongs in adapters/
      core/
        watchWindowSize   imports adapters/windowSize — the core importing an adapter
    api/
      core/
        request         imports stores/sessionStore — lib importing a store
      adapters/
        getOrders       sends its request itself — an adapter reaching outside
  App/
    Sidebar/
      _logic/
        presenter       imports lib/window/adapters/windowSize — past index
                        calls postFavourite — an action of the app: a task calls lib
        savedWidth      reads the platform's storage — outside lib
```
