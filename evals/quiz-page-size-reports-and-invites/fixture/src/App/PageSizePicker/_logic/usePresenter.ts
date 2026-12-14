import { useState, type ChangeEvent } from 'react';
import { getPageSize, setPageSize } from './_utils/pageSize';

const PAGE_SIZES = [10, 20, 50];

export const usePresenter = () => {
  const [query, setQuery] = useState(() => new URLSearchParams());
  const changePageSize = (event: ChangeEvent<HTMLSelectElement>) =>
    setQuery(setPageSize(query, Number(event.target.value)));
  return { pageSize: getPageSize(query), sizes: PAGE_SIZES, changePageSize };
};
