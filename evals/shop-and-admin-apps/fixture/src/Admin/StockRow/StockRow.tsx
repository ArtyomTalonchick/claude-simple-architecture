import { usePresenter } from './_logic/usePresenter';

export const StockRow = () => {
  const { name, checkedOn } = usePresenter();
  return (
    <p>
      {name}, checked on {checkedOn}
    </p>
  );
};
