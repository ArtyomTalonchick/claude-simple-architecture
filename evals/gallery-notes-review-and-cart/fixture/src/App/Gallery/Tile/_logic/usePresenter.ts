import type { GalleryProps } from '../../_logic/usePresenter';

export type TileProps = { title: string; size: GalleryProps['size'] };

const WIDTHS = { small: 120, large: 240 };

export const usePresenter = ({ title, size }: TileProps) => ({
  caption: title.toUpperCase(),
  width: WIDTHS[size],
});
