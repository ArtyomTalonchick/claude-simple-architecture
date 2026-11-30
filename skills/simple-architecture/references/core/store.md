## Store

**Kind.** Is it shared data that lives longer than one call? A store file holds the data and its own API — reading
and changing that data — and nothing else.

**Imports.** Plain functions that reach no store, types — the row of a store in [the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| How it is reached | through its own API. A Presenter and stateful logic subscribe to it or call the API; a task and a plain function call the API at any moment they run — a task after its own `await` too — and never subscribe |
| A subscription the store file exports for a Presenter or stateful logic: whether a user is signed in | part of the store, when it means the same to every user |
| A computation for one of its users: one page's title | a violation: that user's own logic |
| A server call or a step of a business action in a store file | a violation: a [task](task.md) |
| Code that subscribes to a store to show its data | [stateful logic](stateful-logic.md). The store itself is not: reaching it calls no stateful logic |
| A store in the app's stores folder | one that a task of the app's tasks folder reads or changes. One no such task reaches is a violation: it lies in the stores folder of the lowest level that covers its users. So is a store of a level that such a task reaches: it moves to the app's stores folder |
| What only one unit shows | no store: it stays in that unit's [Presenter](presenter.md). A store is for what several units read, in the shape they read it, a few units' UI state included — advice, not checked |

**Good.**

```
OrdersPage/
  _stores/
    ordersStore     the orders and its API: read, set, remove
                    hasOrders — a subscription that means the same to every user
  _logic/
    _tasks/
      cancelOrder   server call, then ordersStore: remove the order
```

**Bad.**

```
OrdersPage/
  _stores/
    ordersStore     the orders and loadOrders, which calls the server — a task inside a store
                    pageTitle — a computation for one page: that page's own logic
    cartStore       reads ordersStore — a store that reaches another store
```
