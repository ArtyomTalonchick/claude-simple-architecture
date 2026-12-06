# React

The stack files for an app that declares `react`, a UI stack: what React code adds to the cards. Each file is
named as the card it adds to, is read with that card and never overrides the model.

- [View](view.md) — a component file: the hooks it may call, markup and computations in JSX.
- [Presenter](presenter.md) — the hook `usePresenter` in the logic folder.
- [Stateful logic](stateful-logic.md) — a hook: the `use` prefix only on a function that calls hooks.
- [Task](task.md) — a task calls no hook; a handler calls it, a `useEffect` only on mount.
- [Type](type.md) — a type derived with `typeof`, and how a View passes on its props type.
- [A unit](unit.md) — the start file `main.tsx`, the route table of a data router, and a folder named `hooks/`.
