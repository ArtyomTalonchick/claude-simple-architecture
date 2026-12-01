import { usePresenter } from './_logic/usePresenter';

export const SearchBar = () => {
  const { query, hint, changeQuery, clearQuery, toggleHint } = usePresenter();
  return (
    <header>
      <input value={query} onChange={changeQuery} />
      <button onClick={clearQuery}>Clear</button>
      <button onClick={toggleHint}>Hint</button>
      {hint ? <p>{hint}</p> : null}
    </header>
  );
};
