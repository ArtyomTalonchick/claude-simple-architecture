---
name: simple-architecture
description: Rules for code structure by Simple Architecture — layers, module boundaries, dependency direction. Use when writing, changing, moving or reviewing code structure (new files, modules, imports, where code belongs) in a project that has a `.claude/simple-architecture/config.json`.
---

# Simple Architecture

Rules for how code is split into layers and modules, in three parts: the **core**, for every project, naming no
technology; the **additions**, each read when its condition holds; the **stacks**, one folder per technology, read
when a project declares them.

## The principle

Architecture exists to cut the human effort of building and keeping a system, and changing code that exists matters
more than adding new code: a feature is added once and changed many times. So when two ways to write something both
work, pick the one that is easier to change later, even if it takes longer to write now. Every rule serves this; a
case no rule covers is decided by it.

## When it applies

Use these rules when you write, change, move or review code structure — new files and modules, imports, where a
piece of code belongs — in a project that has `.claude/simple-architecture/config.json`. No file means the project
does not follow Simple Architecture.

A caller may skip the `architecture-reviewer` agent only when no changed file lies inside an app or the shared
package; one such file is reviewed.

## Order of reading

1. [The model](references/model.md), then the core: [references/core/](references/core/README.md) and every file
   in it.
2. The additions whose condition holds, checked before any is read — each a folder of `references/additions/`,
   every file in it:
   - `no-ui/` — the app's `stack` names no UI stack (a UI stack: `react`);
   - `several-apps/` — the config has `apps` or `shared`;
   - `closed-store-access/` — `storeAccess` is `"closed"`;
   - `schemas/` — the change holds a schema;
   - `translation-texts/` — the change reads a text from translation resources;
   - `ui-kit-state/` — the change holds a ui-kit file that keeps data longer than one call, or a file that
     imports one.
3. The stacks the project declares, in the order it lists them: for each, `references/stack/<name>/README.md` and
   every rule file in that folder.

An addition and a stack rule never override the model. A file of an app lies in its root level or in one of its
places, or is its start file or test infrastructure beside the root folder ([A unit](references/core/unit.md)).
With `apps`, the conditions and the stacks are those of the app that holds the code; code in the shared package
gets no stack.

## The config

Every key is optional; a missing key takes its default. The full file with the defaults:

```json
{
  "stack": [],
  "root": "src/App",
  "utils": "src/utils",
  "uiKit": "src/ui-kit",
  "lib": "src/lib",
  "types": "src/types",
  "logic": "src/logic",
  "stores": "src/stores",
  "tasks": "src/tasks",
  "folders": {
    "components": "_components",
    "tasks": "_tasks",
    "logic": "_logic",
    "stores": "_stores"
  },
  "maxFileLines": 120,
  "storeAccess": "direct"
}
```

- **`stack`** — the stacks to read, in order, each named by its stack folder: `react` means
  `references/stack/react/`. Default `[]`: core rules only.
- **`root`** — the folder of the app's root level, relative to the project root. Default `src/App`: the places
  lie beside it, so it is a folder of its own, never the source folder itself.
- **`utils`**, **`uiKit`**, **`lib`**, **`types`**, **`logic`**, **`stores`**, **`tasks`** — the places of the app
  outside its levels ([The places of an app](references/core/app-folders.md)): utils, the ui-kit, lib, and the
  app's types, logic, stores and tasks folders. Each is a folder relative to the project root that lies beside the
  root level — in the folder that holds `root`. Default: that folder with `utils`, `ui-kit`, `lib`, `types`,
  `logic`, `stores` and `tasks`. They are not `folders.logic`, `folders.tasks` and `folders.stores`; the keys of
  older versions: [references/config.md](references/config.md).
- **`folders.logic`** — a level's logic folder ([A unit](references/core/unit.md)). Default `_logic`.
- **`folders.tasks`** — the tasks folder inside the logic folder: the tasks only its unit calls. Default `_tasks`.
- **`folders.stores`** — a level's stores folder. Default `_stores`.
- **`folders.components`** — a level's folder for the child units that two or more of its units share. Default
  `_components`.
- **`maxFileLines`** — the size in lines above which a file is a violation
  ([the model](references/model.md), law 5). Default `120`.
- **`storeAccess`** — how the stores of the stores folders are reached. `"direct"`, the default: through the
  store's own API. `"closed"`: a store is a folder of plain data behind named reads and writes
  ([closed store access](references/additions/closed-store-access/store.md)).

A repository with several apps — a client, a server and a package of code they share — declares them instead of
`root`, `stack`, the keys of the places and `storeAccess`:

```json
{
  "apps": {
    "client": { "root": "client/src/App", "stack": ["react", "zustand"] },
    "server": { "root": "server/src/app", "tasks": "server/src/actions" }
  },
  "shared": "shared/src"
}
```

- **`apps`** — the apps, by name, each with a `root` (required), a `stack` (default `[]`) and, optional, the keys
  of the places and `storeAccess`, read as the top-level keys are; each app is checked on its own, by its own
  root, places, stacks and `storeAccess`. The same top-level keys are then ignored; `folders` and `maxFileLines`
  apply to every app. Two apps never resolve one folder for the same place, so each `root` has a parent folder of
  its own ([references/config.md](references/config.md)).
- **`shared`** — the folder of the shared package ([the model](references/model.md)), relative to the project
  root. Optional, no default, with or without `apps`.

The rules name a folder by its role and its default, for example "the logic folder (default `_logic/`)"; in a
project, use the configured name.

At session start a hook reads the config, passes the resolved values to the agent and names every value it could not
use. When those values are not in the context (a subagent, a hook that did not run), read the config by the keys
above, and handle a wrong value — or a file that cannot be read — by [references/config.md](references/config.md).

## Reference files

- [references/model.md](references/model.md) — the model.
- [references/core/](references/core/README.md) — the cards; `references/additions/` — the additions.
- [references/config.md](references/config.md) — the places in the config, older keys and wrong values.
- [references/stack/react/](references/stack/react/README.md) — React.
- [references/stack/zustand/](references/stack/zustand/README.md) — Zustand.

Every text follows its template in `docs/rule-format.md` of this plugin's repository.
