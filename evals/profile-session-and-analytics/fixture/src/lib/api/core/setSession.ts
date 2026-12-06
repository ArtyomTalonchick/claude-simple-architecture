import { session } from './session';

export type ApiSession = {
  readAccessToken: () => string | null;
  refresh: () => Promise<string | null>;
};

export const setSession = (given: ApiSession) => {
  session.given = given;
};
