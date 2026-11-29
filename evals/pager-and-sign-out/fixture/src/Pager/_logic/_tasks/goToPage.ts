import { usePagerStore } from '../../_stores/usePagerStore';

export const goToPage = async (page: number) => {
  const response = await fetch(`/api/rows?page=${page}`);
  const { rows, pageCount }: { rows: string[]; pageCount: number } = await response.json();
  usePagerStore.setState({ page, pageCount, rows });
};
