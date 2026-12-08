import { CUISINES, type CuisineName } from '../../../types/cuisines';
import type { Recipe } from '../../../types/recipe';
import { request } from '../core/request';

type RawRecipe = { recipe_id: string; name: string; cuisine_name: string };

const toCuisine = (name: string): CuisineName => (name in CUISINES ? (name as CuisineName) : 'other');

export const getRecipes = async (): Promise<Recipe[]> => {
  const answer = await request('/api/recipes');
  if (answer.status !== 200) throw new Error(`The recipes were not loaded: ${answer.status}`);
  const raw: RawRecipe[] = answer.body;
  return raw.map((item) => ({ id: item.recipe_id, title: item.name, cuisine: toCuisine(item.cuisine_name) }));
};
