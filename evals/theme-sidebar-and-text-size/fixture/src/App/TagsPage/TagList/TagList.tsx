import { usePresenter } from './_logic/usePresenter';

export const TagList = () => {
  const { rows, toggle } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <button aria-pressed={row.isSelected} onClick={() => toggle(row.id)}>
            {row.label}
          </button>
        </li>
      ))}
    </ul>
  );
};
