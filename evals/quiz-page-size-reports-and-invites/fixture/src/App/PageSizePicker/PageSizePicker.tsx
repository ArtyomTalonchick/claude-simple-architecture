import { usePresenter } from './_logic/usePresenter';

export const PageSizePicker = () => {
  const { pageSize, sizes, changePageSize } = usePresenter();
  return (
    <select value={pageSize} onChange={changePageSize}>
      {sizes.map((size) => (
        <option key={size} value={size}>
          {size}
        </option>
      ))}
    </select>
  );
};
