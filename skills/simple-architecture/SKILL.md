---
name: simple-architecture
description: Rules for code structure by Simple Architecture — layers, module boundaries, dependency direction. Use when writing, changing, moving or reviewing code structure (files, modules, imports, where code belongs) in a project that has a `.claude/simple-architecture/config.json`.
---

# Simple Architecture

Rules for how code is split into layers and modules, in three parts: the **core** — the model and its cards,
naming no technology; the **additions**, read by condition; the **stacks**, one folder per technology, read
when declared.

## The principle

Architecture exists to cut the human effort of building and keeping a system, and changing code that exists matters
more than adding new code. So when two ways to write something both work, pick the one that is easier to change
later, even if it takes longer to write now. A case no rule covers is decided by this.

## When it applies

Whenever code structure is written, changed, moved or reviewed in a project that has
`.claude/simple-architecture/config.json`. No file: the project does not follow Simple Architecture.

The `architecture-reviewer` agent may be skipped only when no changed file lies inside an app or the shared
package. No such agent type (a subagent) → give [its file](../../agents/architecture-reviewer.md) to a
general-purpose agent as instructions, or follow it yourself; say which ran, never skip silently.

## What to read

1. Always: [the model](references/model.md) — the kinds of code, the places and the five laws — then every card
   of `references/core/`:
   - the kinds: [View](references/core/view.md), [Presenter](references/core/presenter.md),
     [stateful logic](references/core/stateful-logic.md), [task](references/core/task.md),
     [plain function](references/core/plain-function.md), [store](references/core/store.md),
     [type](references/core/type.md);
   - the places: [a unit](references/core/unit.md), the app's [utils](references/core/utils.md) and
     [hooks](references/core/hooks.md), [the ui-kit](references/core/ui-kit.md), [lib](references/core/lib.md).
     The app's tasks, stores and types folders and the shared package have no card: the model defines them.
2. An addition — every file of its folder in `references/additions/` — only when its condition holds. Decide the
   conditions before reading any:
   - `no-ui/` — the app's `stack` names no UI stack (a UI stack: `react`);
   - `several-apps/` — the config has `apps` or `shared`;
   - `closed-store-access/` — the app's `storeAccess` is `"closed"`;
   - `schemas/` — the change holds a schema;
   - `translation-texts/` — the change reads a text from translation resources by a key;
   - `ui-kit-state/` — the change holds a ui-kit file that keeps data longer than one call, or a file that
     imports one.
3. A stack only when the app declares it, in the order of `stack`: its `README.md` and the files that lists —
   [react](references/stack/react/README.md), [zustand](references/stack/zustand/README.md). A file in a folder
   named as an addition is read only when that addition is.

No addition and no stack file overrides the model. A file of an app
lies in its root level or in one of its places, or is its start file or test infrastructure beside the root
folder. A script another tool runs lies outside these, belongs to no app and is not checked. With `apps`, the
conditions and the stacks are those of the app that holds the code; code in the shared package gets no stack.

## The config

Every key is optional. The defaults:

```json
{
  "stack": [],
  "root": "src/App",
  "uiKit": "src/ui-kit",
  "lib": "src/lib",
  "types": "src/types",
  "utils": "src/utils",
  "hooks": "src/hooks",
  "stores": "src/stores",
  "tasks": "src/tasks",
  "folders": {
    "components": "_components",
    "tasks": "_tasks",
    "logic": "_logic",
    "stores": "_stores",
    "utils": "_utils"
  },
  "maxFileLines": 120,
  "storeAccess": "direct"
}
```

- **`stack`** — the stacks to read, in order, each named as its folder in `references/stack/`.
- **`root`** — the folder of the app's root level, relative to the project root: never the source folder
  itself: the places lie beside it.
- **`uiKit`**, **`lib`**, **`types`**, **`utils`**, **`hooks`**, **`stores`**, **`tasks`** — the places of the app
  outside its levels, each a folder relative to the project root, in the folder that holds `root`; by default
  named as its key, `ui-kit` for `uiKit`.
- **`folders`** — the names of a level's parts ([a unit](references/core/unit.md)): its logic folder, the
  tasks and utils folders inside it, its stores and components folders — not the places `utils`, `tasks`,
  `stores`.
- **`maxFileLines`** — the lines above which a file is a violation.
- **`storeAccess`** — how the stores of the stores folders are reached: `"direct"`, through the store's own API;
  `"closed"`, through named reads and writes
  ([closed store access](references/additions/closed-store-access/store.md)).

A repository with several apps declares them instead of `root`, `stack`, the keys of the places and
`storeAccess`:

```json
{
  "apps": {
    "client": { "root": "client/src/App", "stack": ["react", "zustand"] },
    "server": { "root": "server/src/app" }
  },
  "shared": "shared/src"
}
```

- **`apps`** — the apps, by name, each with a `root` (required) and, optional, a `stack`, the keys of the places
  and `storeAccess`: each app is checked by its own values. `folders` and `maxFileLines` apply to every app.
  Each `root` has a parent folder of its own: two apps never resolve one folder for the same place.
- **`shared`** — the folder of the shared package, relative to the project root. No default; with or without
  `apps`.

Without the session-start hook's resolved values in the context (a subagent), read the config by the keys
above. Older keys, a wrong value and a file that cannot be read: [references/config.md](references/config.md).
