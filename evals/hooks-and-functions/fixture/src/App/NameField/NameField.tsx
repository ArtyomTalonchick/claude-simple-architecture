import { usePresenter } from './_logic/usePresenter';

export const NameField = () => {
  const { name, changeName, restore } = usePresenter();
  return (
    <section>
      <input value={name} onChange={changeName} />
      <button onClick={restore}>Restore</button>
    </section>
  );
};
