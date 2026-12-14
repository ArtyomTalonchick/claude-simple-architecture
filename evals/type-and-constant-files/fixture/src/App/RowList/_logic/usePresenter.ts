import { useState } from 'react';
import { PAGE_SIZE, visibleRows } from './_utils/visibleRows';

const ROWS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];

export const usePresenter = () => {
  const [count, setCount] = useState(PAGE_SIZE);
  const showMore = () => setCount(count + PAGE_SIZE);
  return { rows: visibleRows(ROWS, count), showMore };
};
