import { useNow } from '../../../lib/clock';
import { usePageVisible } from '../../../lib/visibility';
import { useWeatherStore } from '../../_stores/useWeatherStore';

export const usePresenter = () => {
  const visible = usePageVisible();
  const now = useNow(visible ? 1000 : null);
  const temperature = useWeatherStore((state) => state.temperature);
  return {
    time: new Date(now).toLocaleTimeString(),
    temperature: temperature === null ? '' : `${Math.round(temperature)}°`,
  };
};
