# Core rules

Texts that apply to every project, whatever its stack. A core text names no technology; one that needs a name goes
to a stack folder in [../stack/](../stack/). They come from [the model](../model.md): a card states one kind of
code in its **Kind.** line or one place in its **Place.** line, a rule not yet a card in its **Rule.** paragraph. The
templates: `docs/rule-format.md` of this plugin's repository.

Cards:

- [View](view.md) — markup and styles only.
- [Presenter](presenter.md) — the logic of one View.
- [Stateful logic](stateful-logic.md) — state, lifecycle or a subscription, one concern per piece.
- [Task](task.md) — a business action as one function, called from an event.
- [Plain function](plain-function.md) — a computation, a change of UI state or an act on the screen.
- [Store](store.md) — shared data with its own API.
- [Type](type.md) — a type or a constant, placed by the files that name it.
- [Utils](utils.md) — code that knows neither the app nor the world outside.
- [The ui-kit](ui-kit.md) — generic UI, knowing nothing of the app.
- [Lib](lib.md) — modules that hide an integration.
- [The app's logic folder](logic.md) — shared code knowing the app.

Rules:

- [Levels](levels.md) — the one shape of the app root and of every unit folder.
- [Placement by users](placement.md) — a child unit, store, type or constant at the lowest level that covers its
  users.
- [The places of an app](app-folders.md) — the seven places beside the root level, outside every level.
- [Entry folders](entry-folders.md) — an entry with parts only it uses, in a folder named as it.
- [Closed store access](closed-store-access.md) — with `storeAccess` set to `"closed"`, a store as a folder of
  plain data behind named reads and writes.
- [One thing per file](one-thing-per-file.md) — one thing in a file, and the file size limit.
- [Imports](imports.md) — the allowed targets of an import and its one direction.
