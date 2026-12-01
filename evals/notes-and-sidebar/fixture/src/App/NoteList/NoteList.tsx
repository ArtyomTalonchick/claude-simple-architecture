import { usePresenter } from './_logic/usePresenter';

export const NoteList = () => {
  const { notes } = usePresenter();
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>{note.text}</li>
      ))}
    </ul>
  );
};
