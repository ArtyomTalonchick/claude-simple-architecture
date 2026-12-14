## Stateful logic

**Kind.** Does it use state, lifecycle or a store subscription, or call other stateful logic? One piece has one
concern.

**Imports.** As a Presenter — the row of stateful logic in [the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| A function marked as stateful logic by the stack's convention that uses none of these | a violation: a task or a plain function, by meaning |
| Stateful logic in a tasks or utils folder | a violation: it lies in the logic folder |
| Two concerns in one piece: its state and results fall into two groups, and one needs from the other at most a plain value it could take as an argument — a field's value and the request made with it | a violation: split it, and join the two in the Presenter or in other stateful logic, passing that value |
| Steps of one job: waiting, cancelling and retrying one request | one concern |
| What forms a group | state and lifecycle, not results: a request or a subscription can. A value computed only from the input forms none — a filter's options, its selected option and the filtered list are one concern — nor does a reference to an element that only one inline handler uses |
| A listener that outlives the call that added it | stateful logic, not a [plain function](plain-function.md); free of the UI framework, a [lib](lib.md) core's subscription |
| Calling a task | [Task](task.md) |

**Good.**

```
OrderSearch/
  _logic/
    presenter       query = searchQuery(); orders = ordersRequest()
                    onChange(text): query.change(text); orders.search(text)
    searchQuery     the field: value, change, clear
    ordersRequest   search(text) calls the task searchOrders; keeps loading, the result and the error;
                    cancels, retries — one job
    statusFilter    options computed from the orders, the selected status, the filtered orders — one concern
```

**Bad.**

```
OrderSearch/
  _logic/
    orderSearch     the field and the request in one — two concerns
    formatPrice     named as a plain function, but follows the currency in the store — stateful logic
    _tasks/
      currentUser   subscribes to the user store — stateful logic, not a task
```
