## Utils

**Place.** Functions and stateful logic that know neither the app nor the world outside, in the utils folder
(default `utils/`) beside the root level. They know nothing of the app by import, by key or by meaning. Utils is a
base, not shared code: its code is not placed by users and stays there with one user.

**Imports.** Utils only, and packages — every row of the table of places in [the model](../model.md) ends at
utils, and it has no row of its own.

**Cases.**

| Case | Answer |
|---|---|
| A folder inside it | named by its subject (`dates/`, `debounce/`, `errors/`); one named by the kind of code — `helpers/`, `functions/`, `services/`, a tasks folder, a stores folder — is a violation: each piece goes to the folder of its subject |
| An import from the app — a level, the start file, another place, the types folder too | a violation |
| A dependency by key: a text or a service looked up by a name defined outside utils | a violation, as an import is |
| Code that knows the app by meaning — named after or shaped by a domain entity — with no import of the app | a violation: app code, placed by its users ([the model](../model.md), law 3) |
| Code that reaches the world outside: a request, a storage access | not utils: it goes to [lib](lib.md). Wrapping a package, however heavy — a hash over the runtime's crypto, a framework — is not reaching it: the code is placed by its kind |
| Data that lives longer than one call | a violation: utils holds no store |
| A type of an argument or a result | exported by the file it belongs to; utils has no types file |
| Stateful logic that runs an action of the app | takes the [task](task.md) as an argument and runs it from a handler it returns or once on start, never because a value changed |

**Good.**

```
src/
  utils/
    dates/
      formatDate          a plain function; exports DateStyle, the type of its argument
    disclosure/
      disclosure          stateful logic: open / closed state
  App/
    OrdersPage/
      _logic/
        presenter         imports utils/dates/formatDate and DateStyle from it
```

**Bad.**

```
src/
  utils/
    dates/
      formatDate          imports the Order type from types/ — utils importing the app
    orders/
      formatOrderNumber   no import, but it knows what an order number is — app code
    helpers/              a folder named by the kind of code
      disclosure          belongs in utils/disclosure/
    http/
      fetchJson           a request — the world outside: it goes to lib
    types                 a types file — each type lies with its file
  App/
    utils/                a place inside a level — the places lie only beside the root level
```
