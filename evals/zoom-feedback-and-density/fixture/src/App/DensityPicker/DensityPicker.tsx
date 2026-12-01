import { usePresenter } from './_logic/usePresenter';

export const DensityPicker = () => {
  const { options, select } = usePresenter();
  return (
    <section>
      {options.map((option) => (
        <button key={option.value} aria-pressed={option.isActive} onClick={() => select(option.value)}>
          {option.label}
        </button>
      ))}
    </section>
  );
};
