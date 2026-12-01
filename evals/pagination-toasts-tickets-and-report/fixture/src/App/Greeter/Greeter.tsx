import { usePresenter } from './_logic/usePresenter';

export const Greeter = () => {
  const { greet } = usePresenter();
  return <button onClick={greet}>Say hello</button>;
};
