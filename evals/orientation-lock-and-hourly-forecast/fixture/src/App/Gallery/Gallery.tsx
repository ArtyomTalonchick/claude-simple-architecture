import { usePresenter } from './_logic/usePresenter';

export const Gallery = () => {
  const { photos, enterFullScreen } = usePresenter();
  return (
    <section>
      <button onClick={enterFullScreen}>Full screen</button>
      {photos.map((photo) => (
        <img key={photo} src={photo} alt="" />
      ))}
    </section>
  );
};
