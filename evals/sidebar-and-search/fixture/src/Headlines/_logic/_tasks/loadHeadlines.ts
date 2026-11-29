import { useHeadlinesStore } from '../../_stores/useHeadlinesStore';

export const loadHeadlines = async () => {
  const response = await fetch('/api/headlines');
  const headlines: string[] = await response.json();
  useHeadlinesStore.setState({ headlines });
};
