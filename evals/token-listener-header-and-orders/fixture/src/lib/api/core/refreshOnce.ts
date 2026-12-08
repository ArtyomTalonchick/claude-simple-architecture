import { session } from './session';

export type SendRefresh = () => Promise<string | null>;

export const refreshOnce = (sendRefresh: SendRefresh) => {
  session.refreshing ??= sendRefresh()
    .then((accessToken) => {
      session.accessToken = accessToken;
      session.onRefreshed?.(accessToken);
      return accessToken;
    })
    .finally(() => {
      session.refreshing = null;
    });
  return session.refreshing;
};
