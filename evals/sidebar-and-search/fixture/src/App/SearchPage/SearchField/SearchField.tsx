import { usePresenter } from './_logic/usePresenter';

export const SearchField = () => {
  const { query, hasQuery, changeQuery, clear } = usePresenter();
  return (
    <form>
      <input type="search" value={query} onChange={changeQuery} />
      {hasQuery && (
        <button type="button" onClick={clear}>
          Clear
        </button>
      )}
    </form>
  );
};
