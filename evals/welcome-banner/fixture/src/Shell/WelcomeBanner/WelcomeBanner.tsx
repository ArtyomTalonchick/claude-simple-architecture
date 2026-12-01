import { usePresenter } from './_logic/usePresenter';

export const WelcomeBanner = () => {
  const { isShown, dismiss } = usePresenter();
  return isShown ? (
    <section>
      <p>Welcome back!</p>
      <button onClick={dismiss}>Dismiss</button>
    </section>
  ) : null;
};
