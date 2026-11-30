import { usePresenter } from './_logic/usePresenter';

export const SearchBar = () => {
  const { query, placeholder, changeQuery, clearQuery } = usePresenter();
  return (
    <header>
      <input value={query} placeholder={placeholder} onChange={changeQuery} />
      <button onClick={clearQuery}>Clear</button>
    </header>
  );
};
