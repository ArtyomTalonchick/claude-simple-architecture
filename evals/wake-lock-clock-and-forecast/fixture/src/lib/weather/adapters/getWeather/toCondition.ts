import type { Condition } from '../../../../types/weather';

export const toCondition = (code: number): Condition => {
  if (code < 2) return 'sunny';
  return code < 60 ? 'cloudy' : 'rain';
};
