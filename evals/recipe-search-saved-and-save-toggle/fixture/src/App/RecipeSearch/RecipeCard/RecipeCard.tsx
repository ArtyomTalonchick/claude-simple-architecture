import { SaveToggle } from '../../_components/SaveToggle/SaveToggle';

export type RecipeCardProps = { id: string; title: string; cuisine: string };

export const RecipeCard = ({ id, title, cuisine }: RecipeCardProps) => (
  <article>
    <h3>{title}</h3>
    <p>{cuisine}</p>
    <SaveToggle recipeId={id} title={title} place="card" />
  </article>
);
