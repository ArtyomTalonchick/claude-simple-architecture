import { request } from '../core/request';

type Rating = { average: number; count: number; stars: number[] };

export const getRating = async (productId: string): Promise<Rating> => {
  const { body } = await request(`/api/products/${productId}/rating`);
  return { average: body.avg, count: body.total, stars: body.by_stars };
};
