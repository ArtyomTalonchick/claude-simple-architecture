import type { Hour } from '../../../types/hour';

export type RawHour = { time: string; temp_c: number };

export const toHour = (raw: RawHour): Hour => ({ time: raw.time, temperature: raw.temp_c });
