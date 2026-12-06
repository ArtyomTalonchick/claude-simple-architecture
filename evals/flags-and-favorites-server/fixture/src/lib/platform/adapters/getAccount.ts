import { request } from '../core/request';

const OK = 200;

export const getAccount = async (authorization: string): Promise<{ id: string } | null> => {
  const answer = await request(`${process.env.PLATFORM_URL}/me`, { headers: { authorization } });
  return answer.status === OK ? answer.body : null;
};
