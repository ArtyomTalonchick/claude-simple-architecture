## Task: React

**When.** The app's `stack` names `react`.

**Adds.** To [Task](../../core/task.md): a task calls no hook and is not named `use…`, so React's rules of hooks
do not hold it, and it runs anywhere: a handler, a test, an app with no React.

**Cases.**

| Case | Answer |
|---|---|
| The UI framework, for a task and for the plain functions it imports | `react`, `react-dom` (`flushSync`), a router, a UI library; and the DOM: `document`, `focus()`, `setSelectionRange` |
| Navigation | `navigate`, `router.push`, a redirect: the Presenter's, after it awaits the task |
| An effect on mount | a `useEffect` with an empty dependency list |
| An effect that watches | a `useEffect` with dependencies that calls a task — `useEffect(() => { loadShows(genre) }, [genre])` — on the app's own data: state, props, a store value, params built with `useMemo`. Also a generic hook that fetches whenever its params change: `useRequest(fn, params)`, `useShows(genre)`. Allowed on a value from outside: a route param, the query, the hash, a value of a lib hook. Advice, not checked: a unit that loads by a prop that changes while it stays mounted can get `key` from its parent, so a new value is a new mount |
| An effect that only hands a store value to a lib setter (`setAccessToken`) | allowed: it calls no task. Best in a unit that renders nothing (`TokenListener`), so only it re-renders |
| A debounce made once | `useMemo(() => debounce(searchShows, 300), [])`, or a ref, called from the handler. `useDebouncedValue(text)` followed by an effect that calls the task is a violation |
| Loading and the error kept by the caller | a `useState` of the Presenter or of the hook whose handler awaits the task |

**Good.**

```ts
// tasks/logout.ts
export const logout = async () => {
  await postLogout(); // a request of lib/api
  clearSession(); // the session store's API
};

// LogoutButton/_logic/usePresenter.ts
export const usePresenter = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    await logout();
    navigate('/');
  };
  return { isLoading, onClick };
};

// ShowsPage/_logic/usePresenter.ts
export const usePresenter = () => {
  const { pageSize } = useFlags(); // lib/flags, kept up to date: from outside the app
  useEffect(() => {
    loadShows(pageSize);
  }, [pageSize]);
  const search = useMemo(() => debounce(searchShows, 300), []);
  const [query, setQuery] = useState('');
  const onQueryChange = (text: string) => {
    setQuery(text);
    search(text);
  };
  return { query, onQueryChange, onGenreClick: selectGenre };
};
```

**Bad.**

```ts
// tasks/logout.ts — a hook and navigation
export const useLogout = () => {
  const navigate = useNavigate();
  return async () => {
    await postLogout();
    navigate('/');
  };
};

// ShowsPage/_logic/usePresenter.ts — two effects that watch
export const usePresenter = () => {
  const [genre, setGenre] = useState<Genre | null>(null);
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query);
  useEffect(() => {
    loadShows(genre); // the click handler calls selectGenre itself
  }, [genre]);
  useEffect(() => {
    searchShows(debounced); // the change handler calls the debounced task
  }, [debounced]);
  return { query, onQueryChange: setQuery, onGenreClick: setGenre };
};
```
