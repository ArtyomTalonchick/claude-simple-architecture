import { usePresenter } from './_logic/usePresenter';
import { WeatherIcon } from './WeatherIcon/WeatherIcon';

export const Forecast = () => {
  const { condition } = usePresenter();
  return <section>{condition && <WeatherIcon condition={condition} />}</section>;
};
