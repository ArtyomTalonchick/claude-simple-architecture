import { useState } from 'react';
import { clampRating } from './_utils/clampRating';
import { toStars } from './_utils/toStars';

export const usePresenter = () => {
  const [rating, setRating] = useState(0);
  const rate = (value: number) => setRating(clampRating(value));
  return { stars: toStars(rating), rate };
};
