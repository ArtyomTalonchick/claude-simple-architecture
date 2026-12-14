import type { ReviewProps } from '../usePresenter';

const MAX_STARS = 5;

export const starsText = (stars: ReviewProps['stars']) => '★'.repeat(stars) + '☆'.repeat(MAX_STARS - stars);
