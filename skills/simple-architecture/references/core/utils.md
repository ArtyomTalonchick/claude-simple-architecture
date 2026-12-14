## The app's utils folder

**Place.** Utils with users in two or more units, or among the app's tasks and stores, in the utils folder
(default `utils/`) beside the root level.

**Imports.** Lib modules that reach nothing outside, types, types of the ui-kit — the row of utils in
[the model](../model.md).

**Good.**

```
src/
  utils/
    orders/
      isOpenOrder       the presenters of OrderTable and OrderDetails use it
      toOrderRequest    used by the tasks placeOrder and cancelOrder
      orderLabel        used by OrderTable and the task exportOrders: the app's folders import no level
  tasks/
    orders/
      toReceipt         only the task placeOrder uses it — a part of the task
```

**Bad.**

```
src/
  utils/
    orders/
      orderLabel        used only by OrderTable — it belongs in OrderTable/_logic/_utils/
      openOrderCount    reads ordersStore — no util
    helpers/            named by the kind of code
  tasks/
    orders/
      isOpenOrder       two units use it — it belongs in utils/orders/
```
