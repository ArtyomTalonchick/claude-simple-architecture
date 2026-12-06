import { useCurrentPosition } from '../../../lib/geolocation';

export const usePresenter = () => {
  const position = useCurrentPosition();
  const text = position
    ? `${position.latitude.toFixed(3)}, ${position.longitude.toFixed(3)}`
    : 'Finding where you are';
  return { text };
};
