import { usePresenter, type GalleryProps } from './_logic/usePresenter';
import { Tile } from './Tile/Tile';

export type { GalleryProps } from './_logic/usePresenter';

export const Gallery = (props: GalleryProps) => {
  const { titles, size, reverse } = usePresenter(props);
  return (
    <section>
      <button onClick={reverse}>Reverse</button>
      <ul>
        {titles.map((title) => (
          <Tile key={title} title={title} size={size} />
        ))}
      </ul>
    </section>
  );
};
