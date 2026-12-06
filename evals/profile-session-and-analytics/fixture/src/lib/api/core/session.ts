import type { ApiSession } from './setSession';

export const session: { given: ApiSession | null; refreshing: Promise<string | null> | null } = {
  given: null,
  refreshing: null,
};
