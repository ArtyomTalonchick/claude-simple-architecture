import { setSession } from '../core/setSession';
import { postSessionRefresh } from './postSessionRefresh';

export type SendRefresh = (refreshToken: string) => Promise<{ accessToken: string; refreshToken: string } | null>;

type AppSession = {
  readAccessToken: () => string | null;
  refreshSession: (sendRefresh: SendRefresh) => Promise<string | null>;
};

export const configureApiSession = (appSession: AppSession) =>
  setSession({
    readAccessToken: appSession.readAccessToken,
    refresh: () => appSession.refreshSession(postSessionRefresh),
  });
