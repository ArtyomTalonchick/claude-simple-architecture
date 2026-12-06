import { useSessionStore } from '../../../stores/useSessionStore';

export const sendEvent = (name: string) => {
  const { userId } = useSessionStore.getState();
  navigator.sendBeacon('/api/events', JSON.stringify({ name, userId }));
};
