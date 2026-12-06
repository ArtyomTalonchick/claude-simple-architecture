import { request } from '../core/request';

type RawCart = { items: { name: string }[] };

export const getCart = async () => {
  const answer = await request('/api/cart');
  if (answer.status !== 200) throw new Error(`The cart was not loaded: ${answer.status}`);
  return (answer.body as RawCart).items.map((item) => item.name);
};
