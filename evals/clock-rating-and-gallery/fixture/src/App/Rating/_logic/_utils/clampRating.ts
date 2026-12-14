import { MAX_STARS } from '../constants';

export const clampRating = (value: number) => Math.min(Math.max(value, 0), MAX_STARS);
