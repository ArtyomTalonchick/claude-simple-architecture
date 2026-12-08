import type { Hour } from '../../../types/hour';
import { request } from '../core/request';
import { toHour, type RawHour } from './toHour';

export const getHourly = async (): Promise<Hour[]> => {
  const answer = await request('/api/forecast/hourly');
  if (answer.status !== 200) throw new Error(`The forecast was not loaded: ${answer.status}`);
  const raw: RawHour[] = answer.body;
  return raw.map(toHour);
};
