import { usePresenter } from './_logic/usePresenter';

export const PhotoGrid = () => {
  const { rows, toggle } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <button aria-pressed={row.isSelected} onClick={() => toggle(row.id)}>
            {row.title}
          </button>
        </li>
      ))}
    </ul>
  );
};
