import { usePresenter } from './_logic/usePresenter';

export const Orders = () => {
  const { rows } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.title}</li>
      ))}
    </ul>
  );
};
