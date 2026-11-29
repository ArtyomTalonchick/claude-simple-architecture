import { useIsOnline } from '../hooks/useIsOnline';

export const usePresenter = () => {
  const isOnline = useIsOnline();
  return { label: isOnline ? 'Online' : 'Offline' };
};
