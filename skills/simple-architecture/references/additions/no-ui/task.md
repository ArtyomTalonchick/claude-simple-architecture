## Task: an app with no UI

**When.** The `stack` of the app that holds the file names no UI stack — a stack whose README says it is one.

**Adds.** To [Task](../../core/task.md):

- The framework that takes requests is not the UI framework: a task may import it.
- A middleware is a task, however much of a framework and its packages it wraps. Its caller is the framework's
  chain of handlers: the refusal it answers with and passing the request on are its result, and what follows — the
  route's handler — stays with the chain. What it sets on the request for the handlers is its result too: its type
  is declared in its file ([Type](../../core/type.md)), however many units read it.
- A middleware lies as any task does: in the tasks folder of the one unit whose routes use it, or in the app's
  tasks folder when two units do.
- A task is called by a route's handler, by another task and by the start file.

**Good.**

```
app/
  orders/
    orders            the entry: the routes of /orders, each behind requireUser
    _logic/
      _tasks/
        requireUser   a middleware only these routes use: no session — answers 401; else passes the request on
```

**Bad.**

```
app/
  orders/
    orders            the entry
    _logic/
      requireUser     a middleware in the logic folder, outside the tasks folder — it is a task
```
