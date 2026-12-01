import { useIsOnline } from '../../../lib/network';
import { useBadgeOpen } from '../hooks/useBadgeOpen';

export const usePresenter = () => {
  const isOnline = useIsOnline();
  const { isOpen, close } = useBadgeOpen();
  return { label: isOnline ? 'Online' : 'Offline', isOpen, close };
};
