import { usePresenter } from './_logic/usePresenter';
import { NoteRow } from './NoteRow/NoteRow';

export const NoteList = () => {
  const { notes, togglePinned } = usePresenter();
  return (
    <section>
      <button onClick={togglePinned}>Pinned only</button>
      <ul>
        {notes.map((note) => (
          <NoteRow key={note.id} note={note} />
        ))}
      </ul>
    </section>
  );
};
