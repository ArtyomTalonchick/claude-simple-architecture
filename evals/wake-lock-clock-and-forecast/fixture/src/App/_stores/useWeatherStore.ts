import { create } from 'zustand';
import type { Condition, Weather } from '../../types/weather';

type WeatherState = {
  condition: Condition | null;
  temperature: number | null;
  setWeather: (weather: Weather) => void;
};

export const useWeatherStore = create<WeatherState>()((set) => ({
  condition: null,
  temperature: null,
  setWeather: ({ condition, temperature }) => set({ condition, temperature }),
}));
