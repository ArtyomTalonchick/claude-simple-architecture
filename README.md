# simple-architecture

A Claude Code plugin with architecture rules. It gives the agent a small model of how code is split into layers
and modules, and a way for each project to say which technologies it uses, so only the rules that apply are
loaded.

## Install

Add the marketplace and install the plugin:

```
/plugin marketplace add ArtyomTalonchick/claude-simple-architecture
/plugin install simple-architecture@simple-architecture
```

## Update

```
/plugin marketplace update simple-architecture
```

Then restart Claude Code: a session started on an older version keeps loading that version until restarted.
Changes between versions, and how to move a project to a new one: [CHANGELOG.md](CHANGELOG.md).

## Develop locally

Load the plugin from a working copy, and check its manifest and files:

```
claude --plugin-dir path/to/claude-simple-architecture
claude plugin validate .
```

The evals of the reviewer: [docs/evals.md](docs/evals.md).

## How the rules are organised

- **The core** applies to every project: the model — seven kinds of code, the places of an app and five laws —
  and a card per kind and per place. It names no technology, library or framework.
- **Additions** are read only when their condition holds: an app with no UI, several apps, closed store access,
  a schema, translation texts, state in the ui-kit.
- **Stacks** are read only when a project declares them. A stack file says what its technology adds to a card.

Neither an addition nor a stack file overrides the model. The rules live in the `simple-architecture` skill:

```
skills/simple-architecture/
  SKILL.md               when the rules apply, what to read and the config keys
  references/model.md    the kinds, the places, the laws and the two tables of imports
  references/core/       the cards, read on every run
  references/additions/  one folder per condition; each file named as the card it adds to
  references/stack/      one folder per stack: react/, zustand/
  references/config.md   the places in the config, older keys and wrong values
```

The templates of these texts and how a rule is added: [docs/rule-format.md](docs/rule-format.md). The questions
met while writing them: [docs/questions.md](docs/questions.md).

## Configure your project

A project opts in with one file at its root, `.claude/simple-architecture/config.json`; without it, the project
does not follow Simple Architecture. Every key is optional, so `{}` is a valid config. For example:

```json
{
  "stack": ["react", "zustand"],
  "root": "src/App",
  "uiKit": "src/components",
  "maxFileLines": 150
}
```

The map of an app, each folder with its default name and its config key:

```
src/
  main        the start file
  App/        root — the root level: a unit, as every unit below it
    _logic/        folders.logic — the unit's own code, tasks in _tasks/ (folders.tasks), utils
                   in _utils/ (folders.utils)
    _stores/       folders.stores
    _components/   folders.components — units its units share
  tasks/      tasks — the tasks two or more units call
  stores/     stores — the stores those tasks reach
  utils/      utils — utils several units share
  hooks/      hooks — stateful logic they share
  types/      types
  lib/        lib — modules by subject, each behind its index
  ui-kit/     uiKit — generic UI
```

A repository with several apps declares them in `apps`, with a `shared` package; `"storeAccess": "closed"` makes
a store plain data behind named reads and writes. Every key and its default:
[SKILL.md](skills/simple-architecture/SKILL.md), section "The config"; a value that cannot be used and the keys of
older versions: [references/config.md](skills/simple-architecture/references/config.md).

At the start of every session a hook reads the config and tells the agent the resolved values and any problems. The hook needs Node.js on the PATH.

## Review a change

The plugin ships the read-only `architecture-reviewer` agent: it reads the rules, your config and the diff, and
reports each finding as `file:line`, the rule it breaks and why — or says there are no findings.

Ask for it before you commit: "Run the architecture-reviewer agent on my changes." By default it reviews staged
and unstaged changes against `HEAD`; you can pass a commit range or a list of files instead. To check code as it
lies on disk, pass a folder or files to review "as they are" and the path of the project root.

## License

[MIT](LICENSE)
