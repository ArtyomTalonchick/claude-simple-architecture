import { session } from './session';

export type TokenRefreshed = (accessToken: string | null) => void;

export const onAccessTokenRefreshed = (callback: TokenRefreshed) => {
  session.onRefreshed = callback;
  return () => {
    session.onRefreshed = null;
  };
};
