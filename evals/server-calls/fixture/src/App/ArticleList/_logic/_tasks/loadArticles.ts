import { getArticles } from '../../../../lib/api';

export const loadArticles = (section: string) => getArticles(section);
