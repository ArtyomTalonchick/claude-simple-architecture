import { usePresenter } from './_logic/usePresenter';
import { PageHint } from './PageHint/PageHint';

export const OrderBoard = () => {
  const { rows, showAll, showOpen, open } = usePresenter();
  return (
    <section>
      <button onClick={showAll}>All</button>
      <button onClick={showOpen}>Open</button>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            <button onClick={() => open(row.id)}>{row.title}</button>
          </li>
        ))}
      </ul>
      <PageHint />
    </section>
  );
};
