import { describe, expect, it } from 'vitest';
import { toPercent } from '../toPercent';

describe('toPercent', () => {
  it('rounds the share to a whole number', () => {
    expect(toPercent(1, 3)).toBe(33);
    expect(toPercent(2, 3)).toBe(67);
  });

  it('gives zero for an empty whole', () => {
    expect(toPercent(0, 0)).toBe(0);
  });
});
