import { usePresenter } from './_logic/usePresenter';

export const DraftNote = () => {
  const { draft, pinned, changeDraft, pin, clear } = usePresenter();
  return (
    <section>
      <textarea value={draft} onChange={changeDraft} />
      <button
        onClick={() => {
          pin();
          clear();
        }}
      >
        Pin
      </button>
      <button onClick={clear}>Clear</button>
      <output>{pinned}</output>
    </section>
  );
};
