import { MAX_STARS } from '../constants';

export const toStars = (rating: number) =>
  Array.from({ length: MAX_STARS }, (_, index) => ({ value: index + 1, isOn: index < rating }));
