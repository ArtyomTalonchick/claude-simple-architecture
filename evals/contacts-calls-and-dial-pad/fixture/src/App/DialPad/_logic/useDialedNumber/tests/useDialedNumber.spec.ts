import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useDialedNumber } from '../useDialedNumber';

describe('useDialedNumber', () => {
  it('adds a digit to the number', () => {
    const { result } = renderHook(() => useDialedNumber());

    act(() => result.current.addDigit('5'));
    act(() => result.current.addDigit('7'));

    expect(result.current.digits).toBe('57');
  });

  it('takes no digit over the limit', () => {
    const { result } = renderHook(() => useDialedNumber());

    for (const digit of '123456789012') {
      act(() => result.current.addDigit(digit));
    }

    expect(result.current.digits).toBe('12345678901');
  });

  it('clears the number', () => {
    const { result } = renderHook(() => useDialedNumber());

    act(() => result.current.addDigit('5'));
    act(() => result.current.clear());

    expect(result.current.digits).toBe('');
  });
});
