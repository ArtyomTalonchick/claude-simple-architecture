## The app's logic folder

**Place.** Functions and stateful logic that know the app — its types, its data shapes — and have users in two or
more units, or among the app's tasks and stores, in the logic folder (default `logic/`) beside the root level. It
is utils that knows the app: it holds no task and no store.

**Imports.** Lib, types, utils — the row of logic in [the model](../model.md): no store, no task, no level.

**Cases.**

| Case | Answer |
|---|---|
| Code with one user | a violation: it stays with that user — in the unit's logic folder; a function a single task uses, beside that task |
| Users in one unit and among the app's tasks and stores | here: the app's folders import no level |
| A function in the app's tasks folder that more than one task or unit uses | a violation: that folder holds tasks and the parts of tasks only |
| An import of a store or a task | a violation: the data, or the task to run, comes as an argument |
| A subscription to a store | not here: it lies with the store's reads ([Store](store.md)) |
| Stateful logic that runs a task | takes the [task](task.md) as an argument, as in [Utils](utils.md) |
| A call of [lib](lib.md) | by meaning ([the model](../model.md), law 4): a business request is a task's |
| A folder inside it | named by its subject (`orders/`); one named by the kind of code — `helpers/`, `functions/` — is a violation |

**Good.**

```
src/
  logic/
    orders/
      isOpenOrder       a plain function on the Order type — the presenters of OrderTable and OrderDetails use it
      toOrderRequest    used by tasks/orders/placeOrder and tasks/orders/cancelOrder
      orderDraft        stateful logic of two units: a draft's fields; takes the task to run on submit
  stores/
    ordersStore         exports hasOpenOrders, a subscription — with the store's reads
  tasks/
    orders/
      placeOrder
      cancelOrder
      toReceipt         a plain function only placeOrder uses — a part of the task
```

**Bad.**

```
src/
  logic/
    orders/
      openOrders        subscribes to stores/ordersStore — it lies with the store's reads
      orderDraft        imports tasks/orders/placeOrder — it takes the task as an argument
      orderLabel        used only by OrderTable — it belongs in OrderTable/_logic/
    helpers/            a folder named by the kind of code
  tasks/
    orders/
      isOpenOrder       no task and no part of one: two units use it — it belongs in logic/orders/
```
