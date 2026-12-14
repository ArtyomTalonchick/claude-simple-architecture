import { starsText } from './_utils/starsText';

export type ReviewProps = { author: string; stars: number };

export const usePresenter = ({ author, stars }: ReviewProps) => ({ author, stars: starsText(stars) });
