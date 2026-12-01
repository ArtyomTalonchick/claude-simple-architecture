import { usePresenter, type NoteRowProps } from './_logic/usePresenter';

export type { NoteRowProps } from './_logic/usePresenter';

export const NoteRow = (props: NoteRowProps) => {
  const { label, isPinned } = usePresenter(props);
  return (
    <li>
      {label}
      {isPinned && <span>Pinned</span>}
    </li>
  );
};
