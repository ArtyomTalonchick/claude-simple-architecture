import { usePresenter } from './_logic/usePresenter';

export const TagsHeader = () => {
  const { title, clear } = usePresenter();
  return (
    <header>
      <h2>{title}</h2>
      <button onClick={clear}>Clear</button>
    </header>
  );
};
