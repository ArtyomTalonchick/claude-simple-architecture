import { useEffect } from 'react';
import { useWeatherStore } from '../../_stores/useWeatherStore';
import { loadWeather } from './_tasks/loadWeather';

export const usePresenter = () => {
  const condition = useWeatherStore((state) => state.condition);
  useEffect(() => {
    loadWeather();
  }, []);
  return { condition };
};
