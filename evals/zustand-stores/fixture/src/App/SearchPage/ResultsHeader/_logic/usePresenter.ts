import { useResultsHeaderTitle } from '../../_stores/useSearchStore';

export const usePresenter = () => {
  const title = useResultsHeaderTitle();
  return { title };
};
