import { useWindowWidth } from '../../../lib/window/adapters/useWindowWidth';

const WIDE_FROM = 960;

export const usePresenter = () => {
  const width = useWindowWidth();
  return { text: width >= WIDE_FROM ? 'Wide layout' : 'Narrow layout' };
};
