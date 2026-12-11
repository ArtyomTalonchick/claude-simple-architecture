## Presenter

**Kind.** Is it the logic of one View — state, effects, data access, computations, handlers?

**Imports.** Stateful logic, tasks, stores, plain functions, types — the row of a Presenter in
[the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| A Presenter with no logic: empty, or one that only returns its props or their fields | a violation; a plain read of a prop's field is not logic |
| A value that may be absent | returned as none when the part is hidden. A flag computed only as the presence of a value also returned (`hasImage` next to `imageSrc`) is a violation; a flag is right when showing and presence differ: a count of zero, a choice by a ready key, a value the View needs while the part is hidden. Advice, not checked: one a transformation builds, in a named function above the Presenter |
| A child unit that needs a store's data or a task | reads and calls in its own Presenter: handing it a handler that only calls a task is a violation, as is a value read from a store or computed from one unless the child has no Presenter ([View](view.md)) |
| The props a parent gives its child unit | the item a list repeats the child for — whole, its id or a ready row — options of the look, and a handler that does more than call a task, shared by two or more child units, from the parent's logic folder |
| A component of the ui-kit or of a components folder | may get any value or handler; a unit of a components folder may also read a store and call a task itself |
| Own state and lifecycle in two or more groups, by the two-concerns test of [stateful logic](stateful-logic.md) | a **warning**: name the groups. Not counted: stateful logic it calls, values computed from props or from it, a task's loading and error kept by the calling handler |
| A short handler that acts on the screen: prevent the default action, move the focus | may stay inline; a [plain function](plain-function.md) when it grows |

**Good.**

```
OrderPage/
  OrderPage       p = presenter(props); OrderResults()
                  if p.pagination: Pagination(p.pagination)
  _logic/
    presenter     pagination = page count > 1 ? { page, total, onPageChange } : nothing
  OrderResults/   reads the orders store itself
```

**Bad.**

```
OrderPage/
  OrderPage       OrderResults(count = p.count, onRetry = p.onRetry)
                  if p.hasPagination: Pagination(p.pagination)
  _logic/
    presenter     count from the orders store, onRetry calls loadOrders
                  hasPagination = pagination is there
```
