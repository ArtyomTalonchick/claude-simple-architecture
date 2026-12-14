## A unit: React

**When.** The app's `stack` names `react`.

**Adds.** To [A unit](../../core/unit.md):

- The start file is `main.tsx`. It renders `App` and may wrap it in `StrictMode` and in the providers the app
  mounts around it; a component of the app that only `main.tsx` uses for that, such as `AppShell`, is the child
  unit of the root level the card names.
- With a data router (`createBrowserRouter`), `App.tsx` is the root entry that builds the pages' routes, no View;
  it renders `<RouterProvider>`. A guard is a `loader` that returns `redirect()`. The layout, the root route's
  `element`, holds `<Outlet />` and, as child units, the units over every page that hold a link — a nav bar, a
  drawer.
- A folder named `hooks/` is a folder named by the kind of code, wherever a card forbids one — not the app's
  hooks folder.

**Good.**

```tsx
// src/main.tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppShell>
      <App />
    </AppShell>
  </StrictMode>,
);

// src/App/App.tsx — requireGuest lies in src/App/_logic/, the task loadOrders in _logic/_tasks/
const router = createBrowserRouter([
  { element: <Layout />, children: [
    { path: '/', element: <OrdersPage />, loader: loadOrders },
    { path: '/sign-in', element: <SignInPage />, loader: requireGuest },
  ] },
]);
export const App = () => <RouterProvider router={router} />;

// src/App/OrdersPage/_logic/useOrderSearch.ts — a hook lies in the logic folder
// src/hooks/orders/useOrderDraft.ts — two units use it
```

**Bad.**

```tsx
// src/main.tsx — AppShell lies beside main.tsx: it is a child unit, src/App/AppShell/
import { AppShell } from './AppShell';

// src/router.tsx — the route table lies beside main.tsx: it is src/App/App.tsx
// src/App/OrdersPage/hooks/useOrderSearch.ts — a folder named by the kind of code
```
