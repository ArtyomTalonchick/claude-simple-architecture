import { useState } from 'react';
import { clampRating } from './clampRating';
import { toStars } from './toStars';

export const usePresenter = () => {
  const [rating, setRating] = useState(0);
  const rate = (value: number) => setRating(clampRating(value));
  return { stars: toStars(rating), rate };
};
