import { useSessionStore } from '../../stores/useSessionStore';

export const readAccessToken = () => useSessionStore.getState().accessToken;
