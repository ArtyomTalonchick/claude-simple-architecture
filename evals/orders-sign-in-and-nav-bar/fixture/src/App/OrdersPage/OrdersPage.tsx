import { usePresenter } from './_logic/usePresenter';

export const OrdersPage = () => {
  const { rows } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.text}</li>
      ))}
    </ul>
  );
};
