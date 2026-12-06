import { getArticles } from '../../lib/api';
import { useArticlesStore } from '../../stores/useArticlesStore';

type LoadArticlesOptions = { scenario: 'newsPage' | 'homeFeed' };

export const loadArticles = async ({ scenario }: LoadArticlesOptions) => {
  try {
    const articles = await getArticles();
    useArticlesStore.setState({ articles, failed: false });
  } catch {
    if (scenario === 'homeFeed') useArticlesStore.setState({ failed: true });
    else useArticlesStore.setState({ articles: [], failed: true });
  }
};
