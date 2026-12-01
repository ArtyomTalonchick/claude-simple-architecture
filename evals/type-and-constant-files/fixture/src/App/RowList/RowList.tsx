import { usePresenter } from './_logic/usePresenter';

export const RowList = () => {
  const { rows, showMore } = usePresenter();
  return (
    <section>
      <ul>
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
      <button onClick={showMore}>More</button>
    </section>
  );
};
