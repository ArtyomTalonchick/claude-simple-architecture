import { usePresenter } from './_logic/usePresenter';

export const OrderList = () => {
  const { rows } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          {row.text} ({row.status})
        </li>
      ))}
    </ul>
  );
};
