# The model

Every rule comes from this page: seven kinds of code, a few places and five laws. Folders have their default names
here; a project's config sets the real ones.

## Kinds of code

A kind says what a piece of code is, decided by the question below — never by a file's name or folder. Ask
top-down; the first yes decides.

| Kind | The question that decides it |
|---|---|
| View | Is it markup and styles only, every value and handler taken ready? |
| Presenter | Is it the logic of one View — state, effects, data access, computations, handlers? |
| Stateful logic | Does it use state, lifecycle or a store subscription, or call other stateful logic? |
| Task | Is it a business action, or a step of one — would it stay the same action in another UI? |
| Plain function | Is it a computation, a change of UI state or an act on the screen — no business action, no I/O? |
| Store | Is it shared data that lives longer than one call? |
| Type | Does it only describe data, and run nothing? |

A type has two variants, placed and imported as a type: a **schema**, a data shape written as a value that checks
data; and a **constant**, a fixed value, in a constants file. A plain function is a **util** — a computation,
input to output: no task, no store, no screen, no I/O — or, any other, a **UI function**.

A **unit** is a folder named as its entry: a View, its Presenter — none when it has no logic — and what only they
use. In an app with no UI, and at a root level that builds the routes, the entry is the file that gives the unit
to its users.

## Places

A place says where code lies. The map of an app:

```
src/
  main                  the start file
  App/                  the root level: a unit
    App                 the entry
    types               the types file
    constants           the constants file
    _logic/             the logic folder: the unit's own code
      presenter
      _tasks/           the tasks only this unit calls
    _stores/            the stores of this level
    _components/        units two or more units share
    OrdersPage/         a child unit: the same shape
  tasks/                the app's folders
  stores/
  utils/
  hooks/
  types/
  lib/                  the base
    http/               a lib module
    dates/
  ui-kit/
shared/                 the shared package
```

**A unit and its parts.** Every unit folder is a level; the app's root is the root level. Its parts, each
optional, are those of the map.

**The app's folders** lie beside the root level's folder, outside every level, and hold code that knows the app:

- **tasks** — the tasks that two or more units call, with their parts;
- **stores** — the stores those tasks reach;
- **utils** — the utils with users in two or more units, or among the app's tasks and stores;
- **hooks** — the stateful logic with such users;
- **types** — the types, schemas and constants these folders share with each other or with the units; the tasks
  folder holds no types file and no constants file.

**The base** lies there too:

- **the ui-kit** — components that know nothing of the app; a value from outside comes as a prop;
- **lib** — modules by subject: dates, debounce, the app's server. Callers import a module's `index` and do not
  learn whether it reaches outside, wraps a package or only computes. A module may have `core/` (general
  abilities; the only code that reaches outside the process) and `adapters/` (code fitted to a need of the app);
  adapters import the core, never the reverse.

Folders inside the app's folders and lib are named by subject (`dates/`), never by the kind of code
(`helpers/`).

**The shared package** holds the types and code that two or more apps use. Every app imports it; it imports no
app. Its code counts as the types or lib of the app that imports it.

## Laws

**1. Every unit has one shape.** The root level and every unit below it hold the same parts under the same names,
and nothing else lies at a unit's root.

**2. A folder that is a module has one entry.** From outside the folder, only the entry is imported:

- a unit — the file named as the folder; an entry folder — an option for a file with parts only it
  uses — that file, imported by its path with no `index`, or `index`, never both;
- a closed store — a store as a folder of named reads and writes — and a lib module — `index`.

**3. Code lies at the lowest place that covers its users.** A unit's own code counts as one user, each child unit
as one more, a test as none. Code with one user lies with that user. A unit, a store, a type or a constant with
users in two or more units goes to the components folder, stores folder, types file or constants file of the
lowest level that covers them; a logic folder is never shared. A task, a function or stateful logic with such
users goes to the app's folders; what two apps use, to the shared package. When the users change, the code moves.
A type that is part of an API — a props type — stays with that API. The base is not placed by users.

**4. Imports go one way.** Each import is checked by the places of both files and by their kinds.

By place — a place imports only what its row names:

| Place | Imports |
|---|---|
| levels | every place below |
| tasks | stores, utils, lib, types |
| stores | utils, lib modules that reach nothing outside, types |
| utils | lib modules that reach nothing outside, types, types of the ui-kit |
| hooks | utils, lib, types, types of the ui-kit |
| lib | lib, types (in adapters only) |
| the ui-kit | lib modules that reach nothing outside |
| types | types, lib modules that reach nothing outside, the shared package |

```
levels
  │
  ├──────────┬───────────┐
  ▼          ▼           ▼
tasks      hooks     the ui-kit
  ▼          │           │
stores       │           │
  ▼          │           │
utils ◄──────┘           │
  ▼                      │
lib ◄────────────────────┘
  ▼
types
```

Imports only go down the picture, skipping steps or going up only as a row says. Inside a place, the table of
kinds decides.

Among the levels, a file imports its own child units, its own unit's logic folder, and the stores, types file,
constants file and components of its own level and of the levels above — never a parent's entry, another unit's
logic folder, the inside of a child unit or another branch.

By kind — a kind imports only what its row names; "types" covers schemas and constants:

| Kind | Imports |
|---|---|
| View | its own Presenter, child units and components, types |
| Presenter | stateful logic, tasks, stores, plain functions, types |
| stateful logic | as a Presenter |
| task | tasks, stores, utils, types |
| util | utils, types |
| UI function | plain functions, stores, tasks, types |
| store | utils, types |
| type | types |

Code of the base counts as its kind. Lib is called by meaning: an action of the app is a task, and the task calls
lib; a value from outside with no business meaning — the window size — a Presenter or stateful logic takes
directly.

Options and props name what the code does, never who calls it: no caller, screen or scenario (`fromTap`,
`forCheckout`). A closed set of places a shared component supports, each with its own look and behaviour, is a
variant, not a caller. Good: a `place`, card or row — a toast on a card, an undo link in a row.

**5. A file holds one thing.** One View, Presenter, piece of stateful logic, task, plain function, store or
schema, with its own types and constants and the parts only it uses, of any kind — while the file stays small and
readable, no longer than `maxFileLines` (default 120). Functions of one purpose — the get and the set of one
value — may share a file named by their common noun; files split by role are as valid.
