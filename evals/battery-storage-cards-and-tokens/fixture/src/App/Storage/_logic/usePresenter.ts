import { useEffect, useState } from 'react';
import { toCardStatus } from '../../../logic/gauges/toCardStatus';
import type { Gauge } from '../../../types/gauge';
import { loadStorage } from './_tasks/loadStorage';

export const usePresenter = () => {
  const [gauge, setGauge] = useState<Gauge | null>(null);
  useEffect(() => {
    loadStorage().then(setGauge);
  }, []);
  if (!gauge) return { status: 'dim' as const, label: 'Loading' };
  return { status: toCardStatus(gauge), label: `${gauge.used} of ${gauge.total} GB used` };
};
