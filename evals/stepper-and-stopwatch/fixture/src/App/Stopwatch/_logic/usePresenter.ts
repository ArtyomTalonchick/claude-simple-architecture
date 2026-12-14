import { formatDuration } from './_utils/formatDuration';
import { useElapsedSeconds } from './useElapsedSeconds';

export const usePresenter = () => {
  const seconds = useElapsedSeconds();
  return { time: formatDuration(seconds) };
};
