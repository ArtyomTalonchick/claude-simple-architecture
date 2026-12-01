import { usePresenter } from './_logic/usePresenter';

export const FruitList = () => {
  const { rows, selectedName, select, clear } = usePresenter();
  return (
    <section>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            <button aria-pressed={row.isSelected} onClick={() => select(row.id)}>
              {row.name}
            </button>
          </li>
        ))}
      </ul>
      {selectedName && <output>{selectedName}</output>}
      <button onClick={clear}>Clear</button>
    </section>
  );
};
