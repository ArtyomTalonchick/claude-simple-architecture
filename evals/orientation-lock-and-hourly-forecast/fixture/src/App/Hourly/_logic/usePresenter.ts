import { useEffect, useState } from 'react';
import type { Hour } from '../../../types/hour';
import { loadHourly } from './_tasks/loadHourly';

export const usePresenter = () => {
  const [hours, setHours] = useState<Hour[]>([]);
  useEffect(() => {
    loadHourly().then(setHours);
  }, []);
  return { rows: hours.map((hour) => ({ time: hour.time, text: `${hour.time}: ${Math.round(hour.temperature)}°` })) };
};
