import { getHeadlines } from '../../../../lib/api';
import { useHeadlinesStore } from '../../_stores/useHeadlinesStore';

export const loadHeadlines = async () => {
  const headlines = await getHeadlines();
  useHeadlinesStore.setState({ headlines });
};
