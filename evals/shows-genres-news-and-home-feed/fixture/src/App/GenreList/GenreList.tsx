import { usePresenter } from './_logic/usePresenter';

export const GenreList = () => {
  const { genres, onGenreClick } = usePresenter();
  return (
    <nav>
      {genres.map((genre) => (
        <button key={genre} onClick={() => onGenreClick(genre)}>
          {genre}
        </button>
      ))}
    </nav>
  );
};
