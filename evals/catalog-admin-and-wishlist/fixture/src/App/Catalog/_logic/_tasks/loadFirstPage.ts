import { getShowsPage } from '../../../../lib/api';
import { useCatalogStore } from '../../_stores/useCatalogStore';

export const loadFirstPage = async (compactCards: boolean) => {
  const pageSize = compactCards ? 4 : 3;
  const shows = await getShowsPage(1, pageSize);
  useCatalogStore.setState({ shows });
};
