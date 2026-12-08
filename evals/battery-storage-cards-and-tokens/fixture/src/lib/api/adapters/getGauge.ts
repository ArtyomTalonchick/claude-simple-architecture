import type { Gauge } from '../../../types/gauge';
import { request } from '../core/request';

type RawGauge = { used_units: number; total_units: number };

export const getGauge = async (name: 'battery' | 'storage'): Promise<Gauge> => {
  const answer = await request(`/api/gauges/${name}`);
  if (answer.status !== 200) throw new Error(`The gauge was not loaded: ${answer.status}`);
  const raw: RawGauge = answer.body;
  return { used: raw.used_units, total: raw.total_units };
};
