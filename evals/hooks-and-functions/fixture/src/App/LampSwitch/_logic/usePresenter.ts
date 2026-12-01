import { lampState } from './lampState';

export const usePresenter = () => {
  const { isOn, flip } = lampState();
  return { label: isOn ? 'On' : 'Off', flip };
};
