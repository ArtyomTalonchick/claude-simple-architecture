import { usePresenter } from './_logic/usePresenter';
import { PriceRow } from './PriceRow/PriceRow';

export const PriceList = () => {
  const { items, toggleSort } = usePresenter();
  return (
    <section>
      <button onClick={toggleSort}>Sort by price</button>
      <ul>
        {items.map((item) => (
          <PriceRow key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
};
