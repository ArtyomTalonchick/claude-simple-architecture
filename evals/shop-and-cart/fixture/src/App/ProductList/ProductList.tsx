import { usePresenter } from './_logic/usePresenter';

export const ProductList = () => {
  const { rows, add } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.product.id}>
          {row.product.name}: {row.price}
          <button onClick={() => add(row.product)}>Add</button>
        </li>
      ))}
    </ul>
  );
};
