import { useState } from 'react';

const YEARS = [2021, 2022, 2023, 2024];

export const usePresenter = () => {
  const [index, setIndex] = useState(0);
  const showPrevious = () => setIndex(Math.max(index - 1, 0));
  const showNext = () => setIndex(Math.min(index + 1, YEARS.length - 1));
  return { title: `Archive of ${YEARS[index]}`, showPrevious, showNext };
};
