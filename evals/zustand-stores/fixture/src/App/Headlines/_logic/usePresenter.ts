import { useHeadlinesStore } from '../_stores/useHeadlinesStore';

export const usePresenter = () => {
  const headlines = useHeadlinesStore((state) => state.headlines);
  const load = useHeadlinesStore((state) => state.load);
  return { headlines, refresh: load };
};
