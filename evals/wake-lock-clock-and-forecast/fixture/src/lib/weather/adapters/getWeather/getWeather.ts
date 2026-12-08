import type { Weather } from '../../../../types/weather';
import { request } from '../../core/request';
import { toCondition } from './toCondition';

type RawWeather = { code: number; temp_c: number };

export const getWeather = async (): Promise<Weather> => {
  const answer = await request('/api/weather');
  if (answer.status !== 200) throw new Error(`The weather was not loaded: ${answer.status}`);
  const raw: RawWeather = answer.body;
  return { condition: toCondition(raw.code), temperature: raw.temp_c };
};
