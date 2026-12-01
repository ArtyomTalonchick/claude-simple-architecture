import { useSearchBar } from './useSearchBar';

export const usePresenter = () => {
  const { query, changeQuery, clearQuery, isHintOpen, toggleHint } = useSearchBar();
  return { query, hint: isHintOpen ? 'Type a title or an author' : undefined, changeQuery, clearQuery, toggleHint };
};
