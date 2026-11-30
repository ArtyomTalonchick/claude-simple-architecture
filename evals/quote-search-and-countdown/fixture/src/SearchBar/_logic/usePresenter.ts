import { useSearchBar } from './useSearchBar';

export const usePresenter = () => {
  const { query, changeQuery, clearQuery, isNarrow } = useSearchBar();
  return { query, placeholder: isNarrow ? 'Search' : 'Search the catalogue', changeQuery, clearQuery };
};
