import { describe, expect, it } from 'vitest';
import { formatDuration } from '../formatDuration';

describe('formatDuration', () => {
  it('writes the seconds with two digits', () => {
    expect(formatDuration(65)).toBe('1:05');
  });

  it('writes less than a minute with a zero', () => {
    expect(formatDuration(42)).toBe('0:42');
  });
});
