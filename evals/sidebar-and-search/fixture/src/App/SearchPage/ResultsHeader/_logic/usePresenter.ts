import { useHasQuery, useSearchStore } from '../../_stores/useSearchStore';

export const usePresenter = () => {
  const query = useSearchStore((state) => state.query);
  const hasQuery = useHasQuery();
  return { title: hasQuery ? `Results for ${query}` : undefined };
};
