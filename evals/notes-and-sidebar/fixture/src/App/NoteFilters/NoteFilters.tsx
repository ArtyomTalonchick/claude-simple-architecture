import { usePresenter } from './_logic/usePresenter';

export const NoteFilters = () => {
  const { options, select } = usePresenter();
  return (
    <nav>
      {options.map((option) => (
        <button key={option.value} aria-pressed={option.isActive} onClick={() => select(option.value)}>
          {option.label}
        </button>
      ))}
    </nav>
  );
};
