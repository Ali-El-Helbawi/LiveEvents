import { renderHook, waitFor } from '@testing-library/react-native';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('test', 500));
    expect(result.current).toBe('test');
  });

  it('debounces value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      },
    );

    expect(result.current).toBe('initial');

    // Change value
    rerender({ value: 'updated', delay: 500 });

    // Value should still be initial before delay
    expect(result.current).toBe('initial');

    // Fast-forward time
    jest.advanceTimersByTime(500);

    // Now value should be updated
    await waitFor(() => {
      expect(result.current).toBe('updated');
    });
  });

  it('uses custom delay', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 1000 },
      },
    );

    rerender({ value: 'updated', delay: 1000 });

    // Value should still be initial before delay
    expect(result.current).toBe('initial');

    // Fast-forward less than delay
    jest.advanceTimersByTime(500);
    expect(result.current).toBe('initial');

    // Fast-forward remaining time
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(result.current).toBe('updated');
    });
  });

  it('cancels previous timeout on rapid changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      },
    );

    // Rapid changes
    rerender({ value: 'change1', delay: 500 });
    jest.advanceTimersByTime(200);

    rerender({ value: 'change2', delay: 500 });
    jest.advanceTimersByTime(200);

    rerender({ value: 'change3', delay: 500 });
    jest.advanceTimersByTime(200);

    // Value should still be initial
    expect(result.current).toBe('initial');

    // Complete the delay
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      // Should only have the last value
      expect(result.current).toBe('change3');
    });
  });

  it('handles number values', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 0, delay: 500 },
      },
    );

    rerender({ value: 100, delay: 500 });
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(result.current).toBe(100);
    });
  });

  it('handles boolean values', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: false, delay: 500 },
      },
    );

    rerender({ value: true, delay: 500 });
    jest.advanceTimersByTime(500);

    await waitFor(() => {
      expect(result.current).toBe(true);
    });
  });

  it('cleans up timeout on unmount', () => {
    const { unmount } = renderHook(() => useDebounce('test', 500));
    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});
