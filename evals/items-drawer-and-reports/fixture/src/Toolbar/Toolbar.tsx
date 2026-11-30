import { Counter } from '../_parts/Counter/Counter';
import { Button } from '../base/kit/Button/Button';
import { usePresenter } from './_code/usePresenter';

export const Toolbar = () => {
  const { query, total, onQueryChange, onRefresh, onExport } = usePresenter();
  return (
    <header>
      <input type="search" value={query} onChange={onQueryChange} />
      <Counter label="Total" value={total} />
      <Button label="Refresh" onClick={onRefresh} />
      <Button label="Export" onClick={onExport} />
    </header>
  );
};
