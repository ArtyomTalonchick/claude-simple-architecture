import { usePresenter } from './_logic/usePresenter';

export const ItemOpener = () => {
  const { inNewTab, toggleNewTab, open } = usePresenter();
  return (
    <section>
      <label>
        <input type="checkbox" checked={inNewTab} onChange={toggleNewTab} />
        In a new tab
      </label>
      <button onClick={open}>Open</button>
    </section>
  );
};
