import { renderHook, act } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';
import { Store } from '@reduxjs/toolkit';
import { useFavorites } from '../useFavorites';
import { createTestStore } from '../../__tests__/utils/testUtils';
import { createMockEvent } from '../../__tests__/utils/mockData';
import { RootState } from '../../store';

// Type for test state without persist metadata
type TestState = {
  favorites?: { favoriteEvents: RootState['favorites']['favoriteEvents'] };
  settings?: Partial<RootState['settings']>;
  network?: Partial<RootState['network']>;
};

describe('useFavorites', () => {
  function createWrapper(preloadedState?: TestState) {
    const store: Store = createTestStore(preloadedState as Partial<RootState>);
    const Wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );
    return Wrapper;
  }

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns empty favorites initially', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.favoriteEvents).toEqual([]);
    expect(result.current.favoriteIds).toEqual([]);
  });

  it('returns favorite events from store', () => {
    const mockEvents = [
      createMockEvent({ id: 'event-1', name: 'Event 1' }),
      createMockEvent({ id: 'event-2', name: 'Event 2' }),
    ];

    const wrapper = createWrapper({
      favorites: {
        favoriteEvents: mockEvents,
      },
    });

    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.favoriteEvents).toEqual(mockEvents);
    expect(result.current.favoriteIds).toEqual(['event-1', 'event-2']);
  });

  it('checks if event is favorite correctly', () => {
    const mockEvents = [createMockEvent({ id: 'event-1' })];

    const wrapper = createWrapper({
      favorites: {
        favoriteEvents: mockEvents,
      },
    });

    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.isFavorite('event-1')).toBe(true);
    expect(result.current.isFavorite('event-2')).toBe(false);
  });

  it('toggles favorite event', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper });
    const mockEvent = createMockEvent({ id: 'event-1' });

    act(() => {
      result.current.toggleFavorite(mockEvent);
    });

    // After toggle, event should be in favorites
    expect(result.current.isFavorite('event-1')).toBe(true);
    expect(result.current.favoriteEvents).toHaveLength(1);
  });

  it('adds favorite event', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper });
    const mockEvent = createMockEvent({ id: 'event-1' });

    act(() => {
      result.current.addFavorite(mockEvent);
    });

    expect(result.current.isFavorite('event-1')).toBe(true);
    expect(result.current.favoriteEvents).toContainEqual(mockEvent);
  });

  it('removes favorite event', () => {
    const mockEvent = createMockEvent({ id: 'event-1' });

    const wrapper = createWrapper({
      favorites: {
        favoriteEvents: [mockEvent],
      },
    });

    const { result } = renderHook(() => useFavorites(), { wrapper });

    act(() => {
      result.current.removeFavorite('event-1');
    });

    expect(result.current.isFavorite('event-1')).toBe(false);
    expect(result.current.favoriteEvents).toHaveLength(0);
  });

  it('updates isFavorite when favorites change', () => {
    const mockEvent1 = createMockEvent({ id: 'event-1' });

    const wrapper = createWrapper({
      favorites: {
        favoriteEvents: [mockEvent1],
      },
    });

    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.isFavorite('event-1')).toBe(true);
    expect(result.current.isFavorite('event-2')).toBe(false);

    // Add another favorite
    const mockEvent2 = createMockEvent({ id: 'event-2' });
    act(() => {
      result.current.addFavorite(mockEvent2);
    });

    expect(result.current.isFavorite('event-1')).toBe(true);
    expect(result.current.isFavorite('event-2')).toBe(true);
    expect(result.current.favoriteIds).toEqual(['event-1', 'event-2']);
  });

  it('handles multiple favorite operations', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper });
    const event1 = createMockEvent({ id: 'event-1' });
    const event2 = createMockEvent({ id: 'event-2' });

    act(() => {
      result.current.addFavorite(event1);
      result.current.addFavorite(event2);
      result.current.toggleFavorite(event1); // This will remove it
      result.current.removeFavorite('event-2');
    });

    expect(result.current.favoriteEvents).toHaveLength(0);
    expect(result.current.isFavorite('event-1')).toBe(false);
    expect(result.current.isFavorite('event-2')).toBe(false);
  });

  it('returns correct favoriteIds array', () => {
    const mockEvents = [
      createMockEvent({ id: 'event-1' }),
      createMockEvent({ id: 'event-2' }),
      createMockEvent({ id: 'event-3' }),
    ];

    const wrapper = createWrapper({
      favorites: {
        favoriteEvents: mockEvents,
      },
    });

    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.favoriteIds).toEqual([
      'event-1',
      'event-2',
      'event-3',
    ]);
    expect(result.current.favoriteIds).toHaveLength(3);
  });
});
