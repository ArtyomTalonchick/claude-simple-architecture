import { usePresenter } from './_logic/usePresenter';

export const Orders = () => {
  const { rows, onRefresh } = usePresenter();
  return (
    <section>
      <button onClick={onRefresh}>Refresh</button>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>{row.text}</li>
        ))}
      </ul>
    </section>
  );
};
