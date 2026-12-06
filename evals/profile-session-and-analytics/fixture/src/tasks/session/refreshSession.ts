import type { SendRefresh } from '../../lib/api';
import { useSessionStore } from '../../stores/useSessionStore';

export const refreshSession = async (sendRefresh: SendRefresh) => {
  const { refreshToken } = useSessionStore.getState();
  const tokens = refreshToken ? await sendRefresh(refreshToken) : null;
  useSessionStore.setState({
    accessToken: tokens?.accessToken ?? null,
    refreshToken: tokens?.refreshToken ?? null,
  });
  return tokens?.accessToken ?? null;
};
