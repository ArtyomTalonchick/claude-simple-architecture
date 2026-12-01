import { usePresenter } from './_logic/usePresenter';

export const NameFilter = () => {
  const { text, names, changeText } = usePresenter();
  return (
    <section>
      <input value={text} onChange={changeText} />
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
};
