import { usePresenter } from './_logic/usePresenter';

export const SectionList = () => {
  const { rows, toggle } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <button onClick={() => toggle(row.id)}>{row.title}</button>
          {row.isOpen && <p>{row.text}</p>}
        </li>
      ))}
    </ul>
  );
};
