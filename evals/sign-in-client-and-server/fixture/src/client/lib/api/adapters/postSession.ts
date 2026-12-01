import type { SignInBody } from '../../../../shared/signInSchema';
import { request } from '../core/request';

const CREATED = 201;

export const postSession = async (body: SignInBody) => {
  const answer = await request('/api/sessions', { method: 'POST', body: JSON.stringify(body) });
  return answer.status === CREATED;
};
