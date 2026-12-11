## A unit: several apps and the shared package

**When.** The config has `apps` or `shared`.

**Adds.** To [A unit](../../core/unit.md): each app is checked on its own — by its own root, places, stacks and
`storeAccess` — and the shared package by the model and the cards only, with no stack.

**Cases.**

| Case | Answer |
|---|---|
| A level | belongs to one app: no level spans two apps, and the shared package is not a level |
| An import from another app — its levels, its places, anything under its root | a violation |
| What the shared package holds | types, plain functions on them, constants, schemas, and code that would lie in lib. A store, a task, stateful logic or a component there is a violation |
| An import of an app in the shared package | a violation |
| A file of the shared package | checked as its kind, and as the types or lib of the app that imports it ([the model](../../model.md)); an import of it is judged the same way |
| Shared code one app uses, or none, with no type another app needs — a path schema only the server checks | a violation: what one app uses goes to that app. A **warning** naming the planned users, when the caller names the later task — an issue, a milestone — whose users make the place right: a response schema whose reader comes next |
| An app that uses only the type inferred from a shared schema | a user of the schema: the schema stays shared |

**Good.**

```
client/src/
  App/
    SignIn/
      _logic/
        presenter       names SignInBody of shared/src/signInSchema — only the inferred type
server/src/
  app/
    session/
      session           the entry: checks the request by signInSchema of shared/src
shared/src/
  signInSchema          a schema with SignInBody, inferred from it: both apps are its users
  isStrongPassword      a plain function both apps call
```

**Bad.**

```
client/src/
  App/
    OrderList/
      _logic/
        presenter       imports server/src/tasks/createOrder — another app
shared/src/
  order                 imports client/src/App/OrderList
  sessionStore          a store in the shared package
  orderPathSchema       only server checks by it — it goes to server
```
