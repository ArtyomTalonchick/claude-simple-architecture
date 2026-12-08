import type { Condition } from '../../../types/weather';

const ICONS: Record<Condition, string> = { sunny: 'icon-sun', cloudy: 'icon-cloud', rain: 'icon-umbrella' };

export type WeatherIconProps = { condition: Condition };

export const WeatherIcon = ({ condition }: WeatherIconProps) => <i className={ICONS[condition]} aria-label={condition} />;
