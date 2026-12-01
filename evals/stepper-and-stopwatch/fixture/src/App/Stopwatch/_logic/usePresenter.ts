import { formatDuration } from './formatDuration';
import { useElapsedSeconds } from './useElapsedSeconds';

export const usePresenter = () => {
  const seconds = useElapsedSeconds();
  return { time: formatDuration(seconds) };
};
