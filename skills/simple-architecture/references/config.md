# The places and wrong values in the config

The keys of the places in `.claude/simple-architecture/config.json`, and what happens to a value that cannot be
used. Every key and its default is in [SKILL.md](../SKILL.md), section "The config". The session-start hook does
all of this and names each problem; read this file when its output is not in the context.

In every case the user is told what was not used and why.

## The places of an app

`uiKit`, `lib`, `types`, `utils`, `hooks`, `stores` and `tasks` — at the top level, and in each app of `apps` —
each name the folder of one place, relative to the project root. A place lies beside the root level: in the folder
that holds the root level's folder, never inside a level. Its default is that folder with the key's name,
`ui-kit` for `uiKit` — `src/lib` for the root `src/App`. `utils` is the app's utils folder; a unit's is
`folders.utils`.

## Keys of older versions

Each is a config error that names the new key; no default stands in for the old value.

- `folders.lib` — the pure zone is now two places: set `uiKit` and `lib`.
- `folders.uiKit` — set `uiKit`: the ui-kit lies beside the root level, outside lib.
- `lib` in its old meaning, the whole pure zone — the folder it names, or its default, holds a `ui-kit` folder:
  the ui-kit moves to the folder of `uiKit`.
- `logic`, top-level or an app's — the place is now two: set `utils` and `hooks`, and move its code there.
  `folders.logic`, a unit's logic folder, stays.

A root level that is the source folder itself (`"root": "src"`, the old default) moves its root unit into a
folder of its own, by default `src/App`: the places lie beside it.

## A file that cannot be read

- A file that is not valid JSON, or whose top level is not an object: the config cannot be read. Tell the user,
  and do not apply or judge code by the rules until it is fixed.

## Unknown keys

A key the config does not know — at the top level, in `folders` or in an app of `apps` — is ignored.

## Wrong types

A value of the wrong type is ignored and its default is used:

- `stack` (and an app's `stack`) that is not a list of non-empty names → `[]`.
- `root`, `shared`, a key of `folders` or the key of a place that is not a non-empty folder name → its default
  (`shared`: none).
- `folders` that is not an object → every folder name keeps its default.
- `maxFileLines` that is not a positive whole number → `120`.
- `storeAccess` (and an app's `storeAccess`) that is not `"direct"` or `"closed"`, written exactly so →
  `"direct"`.

Names in `stack` are trimmed and compared in lower case; a repeated name counts once. Paths may use either slash;
empty and `.` parts are dropped.

## Unknown stack names

A name in `stack` with no stack folder in `references/stack/` is skipped; the other stacks are still read. Tell the
user, and name the stacks that exist.

## Ignored paths

The key of a place is ignored, and its default is used, when its value is:

- absolute, or has a `..` part;
- the root level;
- not a folder beside the root level — inside it, around it or elsewhere;
- the folder of another place of the same app.

The same holds per app, against its own root.

## `apps` with no usable app

- `apps` that is not an object is ignored.
- An app that is not an object, or has no `root` folder name, is skipped. A wrong value in an app that has a
  `root` falls back as above; the app is still used.
- With no usable app left, `apps` is ignored and the project is one app, read from the top-level `root`, `stack`,
  places and `storeAccess`.
- With at least one usable app, those top-level keys are ignored, and the user is told each one that is set.

## Apps with one folder for the same place

Two or more apps that resolve one folder for the same place — as the defaults do when their root folders lie in
one parent folder — are a config error. The apps are still used, their other files checked as before.
Until it is fixed, the files of such a folder, and a start file and test infrastructure beside those root levels,
are files of no app and are not checked.
