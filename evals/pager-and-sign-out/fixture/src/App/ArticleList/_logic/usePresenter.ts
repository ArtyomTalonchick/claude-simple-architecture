import { useEffect, useState } from 'react';
import { loadArticles } from './_tasks/loadArticles';

export const usePresenter = () => {
  const [titles, setTitles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    loadArticles()
      .then(setTitles)
      .finally(() => setIsLoading(false));
  }, []);
  return { titles, isLoading };
};
