import { useEffect, useState } from 'react';
import { loadRating } from './_tasks/loadRating';

export const usePresenter = (productId: string) => {
  const [average, setAverage] = useState<number | null>(null);
  useEffect(() => {
    loadRating(productId).then(setAverage);
  }, [productId]);
  return { label: average === null ? 'No ratings yet' : `${average.toFixed(1)} / 5` };
};
