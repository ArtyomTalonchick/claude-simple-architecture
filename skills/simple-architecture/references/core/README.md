# The core

The cards, read on every run after [the model](../model.md). A core text names no technology: one that needs a
name is a stack file, in [../stack/](../stack/). A case most changes do not have is an addition in
[../additions/](../additions/), read by its condition; `SKILL.md` lists them.

The kinds of code:

- [View](view.md) — markup and styles only.
- [Presenter](presenter.md) — the logic of one View.
- [Stateful logic](stateful-logic.md) — state, lifecycle or a subscription, one concern per piece.
- [Task](task.md) — a business action as one function.
- [Plain function](plain-function.md) — a computation, a change of UI state or an act on the screen.
- [Store](store.md) — shared data with its own API.
- [Type](type.md) — a type or a constant, placed by the files that name it.

The places:

- [A unit](unit.md) — the parts of its folder, entry folders, the start file, tests, one thing per file.
- [The app's logic folder](logic.md) — shared code knowing the app.
- [Utils](utils.md) — code that knows neither the app nor the world outside.
- [The ui-kit](ui-kit.md) — generic UI, knowing nothing of the app.
- [Lib](lib.md) — modules that hide an integration.

The app's tasks, stores and types folders and the shared package have no card:
[the model](../model.md) defines them.
