import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTastingTour } from './useTastingTour';

describe('useTastingTour', () => {
  it('should cycle through themes', () => {
    const { result } = renderHook(() => useTastingTour());

    expect(result.current.currentTheme.name).toBe('all');

    act(() => {
      result.current.cycleTheme();
    });

    expect(result.current.currentTheme.name).toBe('margarita');
  });

  it('should filter tastings based on the current theme', () => {
    const { result } = renderHook(() => useTastingTour());

    expect(result.current.filteredTastings.length).toBe(5); // all

    act(() => {
      result.current.cycleTheme();
    });

    expect(result.current.currentTheme.name).toBe('margarita');
    expect(result.current.filteredTastings.length).toBe(2);
    expect(result.current.filteredTastings.every(t => t.category === 'margarita')).toBe(true);

    act(() => {
      result.current.cycleTheme();
    });

    expect(result.current.currentTheme.name).toBe('salsa');
    expect(result.current.filteredTastings.length).toBe(1);
    expect(result.current.filteredTastings.every(t => t.category === 'salsa')).toBe(true);
  });
});
