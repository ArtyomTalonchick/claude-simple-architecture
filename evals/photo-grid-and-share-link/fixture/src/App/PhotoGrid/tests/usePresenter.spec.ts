import { act, renderHook } from '@testing-library/react';
import { beforeEach, expect, it } from 'vitest';
import { selectionStore } from '../../_stores/selectionStore/selectionStore';
import { usePresenter } from '../_logic/usePresenter';

beforeEach(() => selectionStore.setState({ selectedIds: [] }));

it('marks the rows whose ids the store holds', () => {
  selectionStore.setState({ selectedIds: ['market'] });
  const { result } = renderHook(() => usePresenter());
  expect(result.current.rows.map((row) => row.isSelected)).toEqual([false, true, false]);
});

it('toggles an id in the store', () => {
  const { result } = renderHook(() => usePresenter());
  act(() => result.current.toggle('bridge'));
  expect(selectionStore.getState()).toEqual({ selectedIds: ['bridge'] });
});
