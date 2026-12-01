export type NoteRowProps = { note: { id: string; text: string; isPinned: boolean } };

export const usePresenter = ({ note }: NoteRowProps) => ({
  label: `#${note.id} ${note.text}`,
  isPinned: note.isPinned,
});
