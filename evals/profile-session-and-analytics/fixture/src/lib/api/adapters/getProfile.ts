import { request } from '../core/request';

type RawProfile = { display_name: string };

export const getProfile = async () => {
  const answer = await request('/api/profile', { withSession: true });
  if (answer.status !== 200) throw new Error(`The profile was not loaded: ${answer.status}`);
  const raw: RawProfile = answer.body;
  return { name: raw.display_name };
};
