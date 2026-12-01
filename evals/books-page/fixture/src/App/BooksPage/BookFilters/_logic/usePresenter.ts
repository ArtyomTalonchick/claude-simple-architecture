import { useFiltersStore } from '../../_stores/useFiltersStore';
import type { Genre } from '../../types';

const GENRES: Genre[] = ['all', 'fiction', 'science'];

export const usePresenter = () => {
  const current = useFiltersStore((state) => state.genre);
  const select = (genre: Genre) => useFiltersStore.setState({ genre });
  return { genres: GENRES, current, select };
};
