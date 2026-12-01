import { usePresenter } from './_logic/usePresenter';

export const Playlist = () => {
  const { title, next } = usePresenter();
  return (
    <section>
      <p>{title}</p>
      <button onClick={next}>Next</button>
    </section>
  );
};
