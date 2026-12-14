const KEY = 'pageSize';
const DEFAULT_PAGE_SIZE = 20;

export const getPageSize = (query: URLSearchParams) => Number(query.get(KEY) ?? DEFAULT_PAGE_SIZE);

export const setPageSize = (query: URLSearchParams, size: number) => {
  const next = new URLSearchParams(query);
  next.set(KEY, String(size));
  return next;
};
