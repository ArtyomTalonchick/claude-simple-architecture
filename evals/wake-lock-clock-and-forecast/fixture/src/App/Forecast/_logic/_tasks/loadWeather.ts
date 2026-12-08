import { getWeather } from '../../../../lib/weather';
import { useWeatherStore } from '../../../_stores/useWeatherStore';

export const loadWeather = async () => {
  const weather = await getWeather();
  useWeatherStore.getState().setWeather(weather);
};
