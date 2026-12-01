import { GenreBadge } from '../_components/GenreBadge/GenreBadge';
import { usePresenter } from './_logic/usePresenter';

export const BookFilters = () => {
  const { genres, current, select } = usePresenter();
  return (
    <nav>
      <GenreBadge label={current} />
      {genres.map((genre) => (
        <button key={genre} onClick={() => select(genre)}>
          {genre}
        </button>
      ))}
    </nav>
  );
};
