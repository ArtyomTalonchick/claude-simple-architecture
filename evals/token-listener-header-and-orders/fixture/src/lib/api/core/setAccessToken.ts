import { session } from './session';

export const setAccessToken = (accessToken: string | null) => {
  session.accessToken = accessToken;
};
