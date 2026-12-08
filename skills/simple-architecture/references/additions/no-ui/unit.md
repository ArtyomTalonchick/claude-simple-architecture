## A unit: an app with no UI

**When.** The `stack` of the app that holds the file names no UI stack — a stack whose README says it is one.

**Adds.** To [A unit](../../core/unit.md), for a unit with no View: its entry is the file that gives the unit to
its users ([the model](../../model.md)), such as the one that builds a server's routes.

**Cases.**

| Case | Answer |
|---|---|
| The entry of a unit with no UI | imports child units, tasks, plain functions, types and the error classes of the base it answers with |
| A route's handler | no kind of its own and no Presenter: it is that entry, or a part of it — a function the entry calls, in its file or in the logic folder — with the entry's imports |
| What a handler does | turns the request into the task's arguments, calls the task, and turns its result or its error into the answer. It may check the request by a [schema](../schemas/type.md) and answer a refusal |
| An order of business steps in a handler: two or more tasks joined by a condition on the data, a store reached directly, I/O | a violation: it is a [task](task.md). Calling one task or another by what the request holds — which field came, which method — is the handler's routing, not such a condition |
| The start file | one per runtime: a server started locally and as a cloud function has two, each running the same entry. A second start file for one runtime is a violation |
| The places | every place but the ui-kit; the client of an outside service is a [lib](../../core/lib.md) module |

**Good.**

```
server/src/
  index                 the start file: starts createApp locally
  function              the start file of a second runtime: wraps createApp as a cloud function
  lib/
    errors/
      index
      NotFoundError     an error class of the base
  tasks/
    placeOrder
  app/
    createApp           the root entry: builds the app with its route modules
    orders/
      orders            the entry: builds the routes of /orders; a body failing orderSchema — 400
      orderSchema       the schema the entry checks the body by
      _logic/
        postOrder       a handler: placeOrder(checked body); NotFoundError — 404
```

**Bad.**

```
server/src/
  index
  start                 a second start file for one runtime
  app/
    orders/
      orders
      _logic/
        postOrder       if the stock store has the item: reserveItem, then placeOrder — an order of business
                        steps, and a store reached directly: it is a task
```
