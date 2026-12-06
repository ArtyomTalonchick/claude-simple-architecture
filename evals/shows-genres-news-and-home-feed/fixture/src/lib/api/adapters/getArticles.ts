import type { Article } from '../../../types/article';
import { request } from '../core/request';

export const getArticles = async (): Promise<Article[]> => {
  const answer = await request('/api/articles');
  if (answer.status !== 200) throw new Error(`The articles were not loaded: ${answer.status}`);
  return answer.body;
};
