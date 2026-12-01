import { usePresenter } from './_logic/usePresenter';

export const NoteForm = () => {
  const { text, isSaving, changeText, save } = usePresenter();
  return (
    <section>
      <input value={text} onChange={changeText} />
      <button disabled={isSaving} onClick={save}>
        Save
      </button>
    </section>
  );
};
