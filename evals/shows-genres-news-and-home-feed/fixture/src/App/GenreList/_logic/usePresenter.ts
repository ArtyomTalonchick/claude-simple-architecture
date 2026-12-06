import { loadShows } from '../../../tasks/shows/loadShows';

const GENRES = ['drama', 'comedy', 'documentary'];

export const usePresenter = () => {
  // Another genre keeps the shows on screen when the request fails.
  const onGenreClick = (genre: string) => loadShows({ genre, onFailure: 'keepShown' });
  return { genres: GENRES, onGenreClick };
};
