import { Pagination } from '../lib/ui-kit/Pagination/Pagination';
import { usePresenter } from './_logic/usePresenter';

export const Archive = () => {
  const { title, showPrevious, showNext } = usePresenter();
  return (
    <section>
      <h2>{title}</h2>
      <Pagination onPrevious={showPrevious} onNext={showNext} />
    </section>
  );
};
