import { session } from './session';

export const refreshOnce = () => {
  if (!session.given) return Promise.resolve(null);
  session.refreshing ??= session.given.refresh().finally(() => {
    session.refreshing = null;
  });
  return session.refreshing;
};
