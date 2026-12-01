import { usePresenter, type TileProps } from './_logic/usePresenter';

export type { TileProps } from './_logic/usePresenter';

export const Tile = (props: TileProps) => {
  const { caption, width } = usePresenter(props);
  return <li style={{ width }}>{caption}</li>;
};
