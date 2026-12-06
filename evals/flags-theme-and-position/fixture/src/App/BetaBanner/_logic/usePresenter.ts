import { useFlags } from '../../../lib/flags';

export const usePresenter = () => {
  const flags = useFlags();
  return { isShown: flags.betaBanner ?? false, text: 'Try the new search: it is in beta' };
};
