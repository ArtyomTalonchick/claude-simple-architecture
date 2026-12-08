import { usePresenter } from './_logic/usePresenter';

export const Header = () => {
  const { greeting } = usePresenter();
  return (
    <header>
      <h1>{greeting}</h1>
    </header>
  );
};
