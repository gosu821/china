import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { usePersistentState } from './usePersistentState';

beforeEach(() => localStorage.clear());

describe('usePersistentState', () => {
  it('uses the default when nothing is stored', () => {
    const { result } = renderHook(() => usePersistentState('k1', { a: 1 }));
    expect(result.current[0]).toEqual({ a: 1 });
  });

  it('saves updates to localStorage as JSON', () => {
    const { result } = renderHook(() => usePersistentState('k2', 0));
    act(() => result.current[1](5));
    expect(result.current[0]).toBe(5);
    expect(JSON.parse(localStorage.getItem('hnn:k2'))).toBe(5);
  });

  it('reads a stored value on mount', () => {
    localStorage.setItem('hnn:k3', JSON.stringify(['x']));
    const { result } = renderHook(() => usePersistentState('k3', []));
    expect(result.current[0]).toEqual(['x']);
  });

  it('supports updater functions', () => {
    const { result } = renderHook(() => usePersistentState('k4', 1));
    act(() => result.current[1]((v) => v + 1));
    expect(result.current[0]).toBe(2);
  });

  it('falls back to default when stored JSON is broken', () => {
    localStorage.setItem('hnn:k5', '{bad');
    const { result } = renderHook(() => usePersistentState('k5', 'd'));
    expect(result.current[0]).toBe('d');
  });
});
