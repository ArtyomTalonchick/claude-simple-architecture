import { usePresenter } from './_logic/usePresenter';

export const ProductCard = () => {
  const { name, price } = usePresenter();
  return (
    <article>
      <h2>{name}</h2>
      <p>{price}</p>
    </article>
  );
};
