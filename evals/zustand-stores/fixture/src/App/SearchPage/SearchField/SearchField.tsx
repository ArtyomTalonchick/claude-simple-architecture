import { usePresenter } from './_logic/usePresenter';

export const SearchField = () => {
  const { query, changeQuery } = usePresenter();
  return <input type="search" value={query} onChange={changeQuery} />;
};
