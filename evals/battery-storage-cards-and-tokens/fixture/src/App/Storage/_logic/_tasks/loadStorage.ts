import { getGauge } from '../../../../lib/api';

export const loadStorage = () => getGauge('storage');
