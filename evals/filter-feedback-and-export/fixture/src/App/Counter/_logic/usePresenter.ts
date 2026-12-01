import { useCounter } from './useCounter/useCounter';

export const usePresenter = () => {
  const { count, increment } = useCounter();
  return { label: `Count: ${count}`, increment };
};
