## Lib

**Place.** Modules by subject in the lib folder (default `lib/`).

**Imports.** Lib, types (in adapters only) — the row of lib in [the model](../model.md): no store, no task,
no level.

**Cases.**

| Case | Answer |
|---|---|
| `index` | re-exports what the module gives, its types among them, each type exported by the file it belongs to: a module has no types file. Advice, not checked: by name, not everything a file exports |
| The parts beside `index` | `core/` and `adapters/`, no empty folder. A module that reaches nothing outside may instead hold files of one kind, any kind — plain functions, stateful logic, error classes; a second kind beside `index` is a violation |
| `core/` | under an interface of the module's own: nothing of the UI framework, nothing of the app's needs — it could move to another project as it is, a subscription to the platform too. It returns the raw answer |
| A core with no name, type or value of its module's subject, that does not reach that subject either — polling while the page is visible, in a module of feature flags | a **warning**: a lib module of its own. Advice, not checked: the subject's module does not import it but exposes a function that takes new values; a task of the app's tasks folder, called by the start file, connects the two |
| `adapters/` | fitted to a need the app has, even before its first caller: stateful logic (loading, the error, a subscription), a function that joins core steps, a conversion of the raw answer to the app's shape, a component — a View and a Presenter — with no store and no task. Never a wrapper or a conversion no one asked for, or a second shape of the same answer |
| A file of a module with parts only it uses, a conversion only one loader calls among them | flat beside it or an entry folder, as in [a unit](unit.md) |
| A dependency by key: a text or a service looked up by a name defined outside lib | a violation, as an import is |
| Code outside `adapters/` that knows the app by meaning — named after or shaped by a domain entity — with no import of the app | a violation: app code, placed by its users ([the model](../model.md), law 3) |
| Who calls it | by meaning ([the model](../model.md), law 4); a value from outside comes through an adapter. An act on the platform that returns nothing — a screen wake lock — is called through an adapter of stateful logic when tied to a screen's lifetime, by a task when one-off |
| Stateful logic that runs an action of the app | takes the [task](task.md) as an argument and runs it from a handler it returns or once on start, never because a value changed |
| The module of the app's own server | its core's `request` — the token, a refresh, a retry — and a function per request over it: in `adapters/`, called by tasks or by a lib module; or, with one caller, above that [task](task.md), over `request` from `index`, which then exports it. Given the session, its core reads the token per request and shares one refresh among the requests refused meanwhile |
| The app's data a module needs — the token, the user | recommended: a task of the app's tasks folder, called by the start file, sets the module up with functions of the app — a read of the token, a refresh. Allowed: a unit with an empty [View](view.md) (`TokenListener`) whose effect hands a store value to the module's setter. A value the module changes — a refreshed token — returns through a callback the app passed in |
| What a core does not know — a schema, a limit, a step that knows one endpoint's answer (a refused refresh turned into nothing) | comes through its configuration or as an argument, and lies with who passes it: the app, an adapter or a task. The app hands in no function of the module itself; a decision of the app — the paths a tracker skips — is a parameter or a prop, never a constant of lib |
| Reaching outside — the network, a storage, geolocation, the window size, an SDK | only in a core, of its own module or another's. Wrapping a package, however heavy — a hash over the runtime's crypto, a framework — is not reaching outside, nor is reading the device clock; a ticking timer is stateful logic |
| Acting on an element | the call on the UI's own element — focus, selection, measuring, finding it — stays in the UI; a general ability over any element — scrolling to its start — may be a lib core called with the element |
| State that outlives a call: a subscription's last value, the running refresh | a detail of the module, in its core or stateful logic: not seen from outside, changed by the module only — no store: a value the app's code must change, a task puts into a store. Its holder with several user files may be a folder as a closed store is — the holder, `reads`, `writes`, `index`; with one, in or beside that file. A subprocess's start and read are one purpose (law 5) |

**Good.**

```
src/
  lib/
    dates/              reaches nothing outside: plain functions
      index             re-exports formatDate and DateStyle
      formatDate        exports DateStyle, the type of its argument
    window/
      index             re-exports windowSize
      core/
        watchWindowSize   subscribes to the platform's raw size
      adapters/
        windowSize      stateful logic: the current size
    api/                the app's server
      index             re-exports request and the adapters
      core/
        request
        session/        a holder with several user files
      adapters/
        configureApi    takes the session from a task on start
        getOrders       converts the answer to the Order type
        toOrders        a part: only getOrders calls it
        postFavourite
    polling/            general: flags/ does not import it
    flags/              setFlags takes new values
  tasks/
    flags/
      watchFlags        on start: polls api's flags into setFlags
    favourites/
      addToFavourites   calls postFavourite, changes the store
    reviews/
      submitReview      postReview above it, over request: its one caller
  App/
    Sidebar/
      _logic/
        presenter       takes windowSize from lib/window
```

**Bad.**

```
src/
  lib/
    dates/
      formatDate        imports the Order type outside adapters/
    orders/
      formatOrderNumber   no import, but knows order numbers — app code
    window/
      windowSize        beside index and core/ — belongs in adapters/
      core/
        watchWindowSize   imports adapters/windowSize
    api/
      core/
        request         imports stores/sessionStore
      adapters/
        getOrders       sends its request itself
  App/
    Sidebar/
      _logic/
        presenter       imports lib/window/adapters/windowSize
                        calls postFavourite — an action of the app
        savedWidth      reads the platform's storage — outside lib
```
