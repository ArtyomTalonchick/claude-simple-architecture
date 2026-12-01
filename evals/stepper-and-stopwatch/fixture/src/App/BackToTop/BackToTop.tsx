import { usePresenter } from './_logic/usePresenter';

export const BackToTop = () => {
  const { isShown, goUp } = usePresenter();
  return <footer>{isShown && <button onClick={goUp}>Back to top</button>}</footer>;
};
