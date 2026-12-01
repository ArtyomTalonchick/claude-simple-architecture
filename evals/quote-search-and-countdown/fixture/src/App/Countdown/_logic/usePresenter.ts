import { useCountdown } from './_tasks/useCountdown';

const START_SECONDS = 90;

export const usePresenter = () => {
  const left = useCountdown(START_SECONDS);
  return { label: `${left} s left` };
};
