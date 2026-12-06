import type { Account } from '../../../types/account';
import { request } from '../core/request';

export const getAccount = async (): Promise<Account> => {
  const answer = await request('/api/account');
  if (answer.status !== 200) throw new Error(`The account was not loaded: ${answer.status}`);
  return answer.body;
};
