import { useEffect, useState } from 'react';
import { toCardStatus } from '../../../logic/gauges/toCardStatus';
import type { Gauge } from '../../../types/gauge';
import { loadBattery } from './_tasks/loadBattery';

export const usePresenter = () => {
  const [gauge, setGauge] = useState<Gauge | null>(null);
  useEffect(() => {
    loadBattery().then(setGauge);
  }, []);
  if (!gauge) return { status: 'dim' as const, label: 'Loading' };
  return { status: toCardStatus(gauge), label: `${gauge.used} of ${gauge.total} mAh used` };
};
