import { getGauge } from '../../../../lib/api';

export const loadBattery = () => getGauge('battery');
