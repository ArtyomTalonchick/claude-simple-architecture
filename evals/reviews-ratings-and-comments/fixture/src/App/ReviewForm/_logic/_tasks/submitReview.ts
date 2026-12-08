import { request } from '../../../../lib/api';

type ReviewRequest = { productId: string; stars: number; text: string };

const postReview = async ({ productId, ...review }: ReviewRequest) => {
  await request(`/api/products/${productId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
};

export const submitReview = async (productId: string, stars: number, text: string) => {
  await postReview({ productId, stars, text: text.trim() });
};
