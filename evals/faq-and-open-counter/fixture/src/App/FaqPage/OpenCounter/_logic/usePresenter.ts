import { useExpandedCount } from '../../_stores/expandedStore/index';

export const usePresenter = () => {
  const count = useExpandedCount();
  return { text: `Answers shown: ${count}` };
};
