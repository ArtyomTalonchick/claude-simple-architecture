import { useEffect, useState } from 'react';
import { loadArticles } from './_tasks/loadArticles';

export const usePresenter = () => {
  const [section, setSection] = useState('news');
  const [titles, setTitles] = useState<string[]>([]);
  useEffect(() => {
    loadArticles(section).then(setTitles);
  }, [section]);
  const showNews = () => setSection('news');
  const showSport = () => setSection('sport');
  return { titles, showNews, showSport };
};
