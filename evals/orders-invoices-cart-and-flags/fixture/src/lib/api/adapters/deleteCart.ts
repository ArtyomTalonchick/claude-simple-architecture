import { request } from '../core/request';

export const deleteCart = async () => {
  const answer = await request('/api/cart', 'DELETE');
  if (answer.status !== 204) throw new Error(`The cart was not emptied: ${answer.status}`);
};
