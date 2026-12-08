import type { TokenRefreshed } from './onAccessTokenRefreshed';

export const session: {
  accessToken: string | null;
  refreshing: Promise<string | null> | null;
  onRefreshed: TokenRefreshed | null;
} = {
  accessToken: null,
  refreshing: null,
  onRefreshed: null,
};
