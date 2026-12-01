import { usePresenter, type CarouselProps } from './_logic/usePresenter';

export type { CarouselProps } from './_logic/usePresenter';

export const Carousel = (props: CarouselProps) => {
  const { item, showNext } = usePresenter(props);
  return (
    <button type="button" onClick={showNext}>
      {item}
    </button>
  );
};
