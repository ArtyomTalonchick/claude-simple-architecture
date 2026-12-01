import { Counter } from '../_parts/Counter/Counter';
import { usePresenter } from './_code/usePresenter';

export const ItemList = () => {
  const { rows, shown } = usePresenter();
  return (
    <section>
      <Counter label="Shown" value={shown} />
      <ul>
        {rows.map((row) => (
          <li key={row.id}>{row.text}</li>
        ))}
      </ul>
    </section>
  );
};
