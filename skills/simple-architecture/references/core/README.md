# Core rules

Texts that apply to every project, whatever its stack. A core text names no technology; one that needs a name goes
to a stack folder in [../stack/](../stack/). They come from [the model](../model.md): a card states one kind of
code in its **Kind.** line, and a rule not yet rewritten as a card states itself in its **Rule.** paragraph. The
templates are in `docs/rule-format.md` of this plugin's repository; a line below only says what its file is about.

Cards:

- [View](view.md) — markup and styles only.
- [Presenter](presenter.md) — the logic of one View.
- [Stateful logic](stateful-logic.md) — state, lifecycle or a subscription, one concern per piece.
- [Task](task.md) — a business action as one function, called from an event.
- [Plain function](plain-function.md) — a computation, a change of UI state or an act on the screen.
- [Store](store.md) — shared data with its own API.
- [Type](type.md) — a type or a constant, placed by the files that name it.

Rules:

- [Levels](levels.md) — the one shape of the app root and of every unit folder.
- [Placement by users](placement.md) — a child unit, store, type or constant at the lowest level that covers its
  users.
- [The app's folders](app-folders.md) — the tasks two or more units call, the stores they reach and the types
  these share with the units, outside every level.
- [Entry folders](entry-folders.md) — an entry with parts only it uses, in a folder named as it.
- [Closed store access](closed-store-access.md) — with `storeAccess` set to `"closed"`, a store as a folder of
  plain data behind named reads and writes.
- [Pure zone](pure-zone.md) — code that knows nothing of the app, generic I/O included.
- [One thing per file](one-thing-per-file.md) — one thing in a file, and the file size limit.
- [Imports](imports.md) — the allowed targets of an import and its one direction.
