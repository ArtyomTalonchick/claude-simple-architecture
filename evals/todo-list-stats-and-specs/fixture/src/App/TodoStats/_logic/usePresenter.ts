import { pluralize } from '../../../utils/text/pluralize';
import { useProgress } from './useProgress/useProgress';

export const usePresenter = () => {
  const { done, total, percent } = useProgress();
  return { label: `${done} of ${total} ${pluralize(total, 'task', 'tasks')} done`, percent };
};
