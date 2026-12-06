import { create } from 'zustand';
import type { Article } from '../types/article';

type ArticlesState = { articles: Article[]; failed: boolean };

export const useArticlesStore = create<ArticlesState>()(() => ({ articles: [], failed: false }));
