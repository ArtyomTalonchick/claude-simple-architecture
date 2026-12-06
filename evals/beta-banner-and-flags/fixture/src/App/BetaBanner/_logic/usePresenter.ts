import { useFlag } from '../../../lib/flags';

export const usePresenter = () => {
  const isShown = useFlag('betaBanner');
  return { isShown, text: 'Try the new search: it is in beta' };
};
