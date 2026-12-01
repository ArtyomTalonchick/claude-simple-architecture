import { usePresenter } from './_logic/usePresenter';

export const Gallery = () => {
  const { photos } = usePresenter();
  return (
    <ul>
      {photos.map((photo) => (
        <li key={photo}>
          <img src={photo} alt="" />
        </li>
      ))}
    </ul>
  );
};
