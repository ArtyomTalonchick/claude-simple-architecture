import { GenreBadge } from '../_components/GenreBadge/GenreBadge';
import { usePresenter } from './_logic/usePresenter';
import { SelectionNote } from './SelectionNote/SelectionNote';

export const BookTable = () => {
  const { text, rows, changeText, select } = usePresenter();
  return (
    <section>
      <input value={text} onChange={changeText} />
      <ul>
        {rows.map((row) => (
          <li key={row.title}>
            <button onClick={() => select(row.title)}>{row.title}</button>
            <GenreBadge label={row.genre} />
          </li>
        ))}
      </ul>
      <SelectionNote />
    </section>
  );
};
