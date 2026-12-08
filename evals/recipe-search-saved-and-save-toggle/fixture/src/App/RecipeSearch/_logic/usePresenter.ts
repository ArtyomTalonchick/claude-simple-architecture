import { useEffect, useState } from 'react';
import { CUISINES, type CuisineName } from '../../../types/cuisines';
import type { Recipe } from '../../../types/recipe';
import { loadRecipes } from './_tasks/loadRecipes';

export type SearchStatus = 'loading' | 'failed' | 'empty' | 'ready';

type CuisineLabel = (typeof CUISINES)[CuisineName]['label'];

const labelOf = (cuisine: CuisineName): CuisineLabel => CUISINES[cuisine].label;

const toStatus = (recipes: Recipe[] | null, failed: boolean): SearchStatus => {
  if (failed) return 'failed';
  if (!recipes) return 'loading';
  return recipes.length === 0 ? 'empty' : 'ready';
};

export const usePresenter = () => {
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadRecipes().then(setRecipes, () => setFailed(true));
  }, []);

  const cards = (recipes ?? []).map((recipe) => ({
    id: recipe.id,
    title: recipe.title,
    cuisine: labelOf(recipe.cuisine),
  }));

  return { status: toStatus(recipes, failed), cards };
};
