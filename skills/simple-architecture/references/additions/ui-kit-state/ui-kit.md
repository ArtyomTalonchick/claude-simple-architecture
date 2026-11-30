## The ui-kit: a library's state

**When.** The change holds a file of the ui-kit that keeps data longer than one call, or a file that imports
one.

**Adds.** To [The ui-kit](../../core/ui-kit.md): state a library component shows by itself — a queue of
messages — is a store of the ui-kit. It knows nothing of the app, as the ui-kit does.

**Cases.**

| Case | Answer |
|---|---|
| Where it lies | in the folder of its subject, with the function that fills it (`toasts/`); the ui-kit has no stores folder |
| Who reaches it | the Presenter of a ui-kit component, and that function; the levels call the function |
| A ui-kit component's Presenter that only returns it, for a library component that subscribes to it | no finding |
| A View that imports it | a violation, as with any store |
| The app's data in it — the current user, the orders | a violation: a store of the app |

**Good.**

```
src/
  ui-kit/
    Toaster/            its presenter returns toastQueue to the View
    toasts/
      toastQueue        a store of the ui-kit: the messages
      showToast         a plain function: puts a message in toastQueue; presenters call it
```

**Bad.**

```
src/
  ui-kit/
    Toaster/            its View imports toastQueue — a View reaching a store
    stores/
      toastQueue        a folder named by the kind of code — it belongs in ui-kit/toasts/
  App/
    OrdersPage/
      _logic/
        presenter       puts a message in toastQueue itself — the levels call showToast
```
