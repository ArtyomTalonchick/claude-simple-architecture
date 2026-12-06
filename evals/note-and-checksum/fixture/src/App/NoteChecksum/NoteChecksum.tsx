import { usePresenter } from './_logic/usePresenter';

export const NoteChecksum = () => {
  const { text, checksum, changeText, showChecksum } = usePresenter();
  return (
    <section>
      <textarea aria-label="Note" value={text} onChange={(event) => changeText(event.target.value)} />
      <button onClick={showChecksum}>Show checksum</button>
      {checksum && <output>{checksum}</output>}
    </section>
  );
};
