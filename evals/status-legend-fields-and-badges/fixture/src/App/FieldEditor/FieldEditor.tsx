import { usePresenter } from './_logic/usePresenter';

export const FieldEditor = () => {
  const { labels, addNumber } = usePresenter();
  return (
    <section>
      <ul>
        {labels.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <button onClick={addNumber}>Add a number</button>
    </section>
  );
};
