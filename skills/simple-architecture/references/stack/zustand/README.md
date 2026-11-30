# Zustand

The stack files for an app that declares `zustand`: what Zustand stores add to the cards. Each file is named as
the card it adds to, is read with that card and never overrides the model. A file in a folder named as an
addition adds to that addition and is read only when the addition is.

- [Store](store.md) — a store made by `create`: its hook in a Presenter and stateful logic, `getState()` and
  `setState()` in a task and a plain function.
- [Store: closed store access](closed-store-access/store.md) — with `storeAccess` set to `"closed"`: the store
  object, its read hooks, read functions and writes.
