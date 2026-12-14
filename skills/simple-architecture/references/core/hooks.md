## The app's hooks folder

**Place.** Stateful logic with users in two or more units, in the hooks folder (default `hooks/`) beside the root
level.

**Imports.** Utils, lib, types, types of the ui-kit — the row of hooks in [the model](../model.md): no store, no
task, no level.

**Cases.**

| Case | Answer |
|---|---|
| An import of a store or a task | a violation: the data, or the task to run, comes as an argument |
| A subscription to a store | not here: it lies with the store's reads ([Store](store.md)) |
| A [UI function](plain-function.md) with users in two or more units | here too |

**Good.**

```
src/
  hooks/
    orders/
      orderDraft        two units use it: a draft's fields; takes the task to run on submit
  stores/
    ordersStore         exports hasOpenOrders, a subscription
```

**Bad.**

```
src/
  hooks/
    orders/
      openOrders        subscribes to ordersStore — it lies with the store's reads
      orderDraft        imports the task placeOrder
      orderSearch       used only by OrdersPage — it belongs in OrdersPage/_logic/
      isOpenOrder       a util — it belongs in utils/orders/
```
