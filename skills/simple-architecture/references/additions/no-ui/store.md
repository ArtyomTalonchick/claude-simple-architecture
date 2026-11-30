## Store: an app with no UI

**When.** The `stack` of the app that holds the file names no UI stack — a stack whose README says it is one.

**Adds.** To [Store](../../core/store.md):

- A server store may keep its data in its own database: its API reads and writes it through the database's
  client, which the store file imports. That is the store's own I/O, not a task's.
- A store whose API calls anything else — a price service, another app's database — is a violation: a
  [task](../../core/task.md) calls [lib](../../core/lib.md) and writes the store.
- A store with several implementations is a store entry folder: its entry is the API and picks one by the
  environment — memory locally, the database where the app is deployed — and each implementation is a part. Its
  users import the entry only.

**Good.**

```
server/src/
  stores/
    favoritesStore      the API over the app's own database, through its client
    resultsTable/
      resultsTable      the entry: the API; picks the database where the app is deployed, memory otherwise
      memoryResults     a part: the API over a list in memory
      databaseResults   a part: the API over the app's own database
```

**Bad.**

```
server/src/
  stores/
    pricesStore         its get calls a price service — not its own database: a task calls lib
  tasks/
    saveResult          imports stores/resultsTable/databaseResults — a part, past the entry
```
