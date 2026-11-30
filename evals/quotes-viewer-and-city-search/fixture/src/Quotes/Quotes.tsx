import { Carousel } from '../lib/ui-kit/Carousel/Carousel';
import { usePresenter } from './_logic/usePresenter';

export const Quotes = () => {
  const { quotes, select } = usePresenter();
  return (
    <section>
      <button onClick={() => select('work')}>Work</button>
      <button onClick={() => select('rest')}>Rest</button>
      <Carousel items={quotes} />
    </section>
  );
};
