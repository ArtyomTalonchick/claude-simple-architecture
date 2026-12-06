import { useSessionStore } from '../../../_stores/useSessionStore';

export const usePresenter = () => {
  const user = useSessionStore((state) => state.user);
  return { greeting: user ? `Hi, ${user.name}` : null };
};
