import { usePresenter } from './_logic/usePresenter';

export const DraftList = () => {
  const { drafts, remove } = usePresenter();
  return (
    <ul>
      {drafts.map((draft) => (
        <li key={draft.id}>
          {draft.title}
          <button onClick={() => remove(draft.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
};
