import { useState } from 'react';

export type GalleryProps = { size: 'small' | 'large' };

const TITLES = ['Harbour', 'Bridge', 'Market'];

export const usePresenter = ({ size }: GalleryProps) => {
  const [isReversed, setIsReversed] = useState(false);
  const reverse = () => setIsReversed((value) => !value);
  const titles = isReversed ? [...TITLES].reverse() : TITLES;
  return { titles, size, reverse };
};
