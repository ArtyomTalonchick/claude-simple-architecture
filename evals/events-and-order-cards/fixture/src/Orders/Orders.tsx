import { OrderCard } from '../lib/ui-kit/OrderCard/OrderCard';
import { usePresenter } from './_logic/usePresenter';

export const Orders = () => {
  const { cards } = usePresenter();
  return (
    <section>
      {cards.map((card) => (
        <OrderCard key={card.number} number={card.number} total={card.total} />
      ))}
    </section>
  );
};
