import { getRows } from '../../../../lib/api';
import { usePagerStore } from '../../_stores/usePagerStore';

export const goToPage = async (page: number) => {
  const { rows, pageCount } = await getRows(page);
  usePagerStore.setState({ page, pageCount, rows });
};
