import { useEffect } from 'react';
import { useArticlesStore } from '../../../stores/useArticlesStore';
import { loadArticles } from '../../../tasks/articles/loadArticles';

const SHOWN_COUNT = 3;

export const usePresenter = () => {
  const articles = useArticlesStore((state) => state.articles);
  useEffect(() => {
    loadArticles({ scenario: 'homeFeed' });
  }, []);
  return { titles: articles.slice(0, SHOWN_COUNT).map((article) => article.title) };
};
