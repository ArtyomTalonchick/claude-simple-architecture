import { usePresenter } from './_logic/usePresenter';

export const PageHint = () => {
  const { text, isShown, hide } = usePresenter();
  return (
    <footer>
      {isShown && (
        <p>
          {text} <button onClick={hide}>Hide</button>
        </p>
      )}
    </footer>
  );
};
