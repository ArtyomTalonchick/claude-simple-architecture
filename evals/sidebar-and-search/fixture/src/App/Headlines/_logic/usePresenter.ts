import { useHeadlinesStore } from '../_stores/useHeadlinesStore';
import { loadHeadlines } from './_tasks/loadHeadlines';

export const usePresenter = () => {
  const headlines = useHeadlinesStore((state) => state.headlines);
  return { headlines, refresh: loadHeadlines };
};
