import { SaveToggle } from '../_components/SaveToggle/SaveToggle';
import { usePresenter } from './_logic/usePresenter';

export const SavedRecipes = () => {
  const { rows, isEmpty } = usePresenter();
  if (isEmpty) return <p>Nothing saved yet</p>;
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          {row.title}
          <SaveToggle recipeId={row.id} title={row.title} place="row" />
        </li>
      ))}
    </ul>
  );
};
