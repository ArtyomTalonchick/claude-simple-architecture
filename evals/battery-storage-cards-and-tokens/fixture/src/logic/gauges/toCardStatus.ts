import type { Gauge } from '../../types/gauge';
import type { CardStatus } from '../../ui-kit/Card/Card';

export const toCardStatus = ({ used, total }: Gauge): CardStatus => {
  const free = 1 - used / total;
  if (free < 0.1) return 'critical';
  return free < 0.25 ? 'warning' : 'dim';
};
