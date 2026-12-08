import { getRating } from '../../../../lib/api';

export const loadStarShares = async (productId: string) => {
  const rating = await getRating(productId);
  return rating.stars.map((votes, index) => ({
    stars: index + 1,
    share: rating.count === 0 ? 0 : votes / rating.count,
  }));
};
