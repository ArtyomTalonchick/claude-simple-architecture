import { useItemIndex } from './useItemIndex';

export type CarouselProps = { items: string[] };

export const usePresenter = ({ items }: CarouselProps) => {
  const { index, setIndex } = useItemIndex(items);
  const showNext = () => setIndex((index + 1) % items.length);
  return { item: items[index], showNext };
};
