import { getArticles } from '../../../../lib/api';

export const searchArticles = (query: string) => getArticles(query);
