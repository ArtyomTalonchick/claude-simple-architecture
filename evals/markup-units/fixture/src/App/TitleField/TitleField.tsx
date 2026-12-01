import { usePresenter } from './_logic/usePresenter';

export const TitleField = () => {
  const { title, changeTitle } = usePresenter();
  return (
    <section>
      <input value={title} onChange={changeTitle} />
      <h2>{title || 'Untitled'}</h2>
    </section>
  );
};
