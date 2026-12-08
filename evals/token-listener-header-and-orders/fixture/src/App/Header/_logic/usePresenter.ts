import { useSessionStore } from '../../_stores/useSessionStore';

export const usePresenter = () => {
  const userName = useSessionStore((state) => state.userName);
  return { greeting: userName ? `Hello, ${userName}` : 'Hello, guest' };
};
