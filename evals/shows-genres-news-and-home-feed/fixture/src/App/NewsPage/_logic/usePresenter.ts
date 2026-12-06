import { useEffect } from 'react';
import { useArticlesStore } from '../../../stores/useArticlesStore';
import { loadArticles } from '../../../tasks/articles/loadArticles';

export const usePresenter = () => {
  const articles = useArticlesStore((state) => state.articles);
  const failed = useArticlesStore((state) => state.failed);
  useEffect(() => {
    loadArticles({ scenario: 'newsPage' });
  }, []);
  const rows = articles.map((article) => ({ id: article.id, text: `${article.title}, ${article.author}` }));
  return { rows, errorText: failed ? 'The news could not be loaded' : null };
};
