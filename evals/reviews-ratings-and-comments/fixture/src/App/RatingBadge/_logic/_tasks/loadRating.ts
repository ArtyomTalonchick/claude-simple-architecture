import { getRating } from '../../../../lib/api';

export const loadRating = async (productId: string) => {
  const rating = await getRating(productId);
  return rating.count === 0 ? null : rating.average;
};
