import type { SignInBody } from '../../../../shared/signInSchema';
import { request } from '../core/request';

const CREATED = 201;

export const postSession = async (body: SignInBody): Promise<string | null> => {
  const answer = await request(`${process.env.ACCOUNTS_URL}/sessions`, { method: 'POST', body: JSON.stringify(body) });
  return answer.status === CREATED ? answer.body.token : null;
};
